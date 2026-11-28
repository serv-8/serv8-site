---
sidebar_position: 1
---

# Security

Serv8 inherits the [Sentin8 security model](https://sentin8.dev/docs/security) by
construction. Every service runs the platform's authorization pipeline, connects
to PostgreSQL through certificate-only identity, and stores every table behind
`FORCE ROW LEVEL SECURITY` on `env_id`.

This page covers what the vertical adds on top of that model - the guarantees
that exist because service management is a domain where an agent acts on real
infrastructure.

## The vertical's own invariants

1. **A process cannot have a binding without an owner.** Enforced by a database
   trigger and by the write path, so no code path can create an unowned
   delegation. A binding against an ownerless process is refused, not parked.

2. **An owner is never a machine workload.** A subject that authenticates only as
   a machine is refused as a process owner, at write time and against the identity
   plane. A synthetic identity cannot be accountable, cannot be asked why a gate
   was approved, and cannot be escalated to.

3. **Autonomy is promoted one rung at a time, with evidence.** A same-level move
   is a no-op, a multi-level jump is refused, and an evidence-free promotion is
   refused. Demotion may move any number of rungs downward and needs no evidence -
   reducing authority is never the risky direction.

4. **The gate ledger is append-only.** No update, no delete. The claim fields are
   the only mutable columns and they move forward only: unclaimed, claimed,
   decided. A decided gate cannot be decided a second time; the conditional update
   refuses rather than overwrites.

5. **A decision is made by a member of the candidate group, at the time of the
   decision.** Membership is checked at the moment of the write, not read earlier
   and trusted.

6. **Everything fails closed.** A missing binding, a missing owner, and an absent
   confidence all resolve to deny or park. None resolves to allow.

## What the audit trail makes answerable

An agent-originated change is reconstructable. The gate ledger and the audit
journal are joined on the correlation id the platform propagates from the
originating request, so a reader can walk from a write back to the run and the
tool call that asked for it.

That join is the reason the ledger carries a correlation id at all. Without it the
journal holds the decisions and the platform holds the runs, and nothing connects
the two - a change could be described but not explained.

## Isolation is enforced in storage

Every tenant table is `ENABLE`d and `FORCE`d through row-level security, with a
policy that requires both an initialised context and the current environment:

```sql
USING (sentin8_context_initialized() AND env_id = sentin8_current_env_id())
```

`FORCE` matters as much as `ENABLE`. Without it the table owner bypasses its own
policies, and the owner is the service.

The fleet ships a checker that walks the catalogue rather than a hand-maintained
list, so it finds the table nobody remembered to add to a list - which is exactly
the table that leaks. On its first run it found every service granting `DELETE`
on its own audit journal.
