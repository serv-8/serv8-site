---
sidebar_position: 1
---

# Serv8 - the IT service management vertical

Serv8 is the Sentin8 vertical for AI-driven IT service management. It implements
the fourteen FitSM processes as eleven Rust services on the Sentin8 platform:
service portfolio, service level, reporting, availability and continuity,
capacity, customer relationship, supplier, incident and service request, problem,
configuration, change, release, information security, and continual improvement.

The vertical's distinguishing property is not that agents do the work. It is that
every agent is bound to a **named human process owner**. An agent proposes,
correlates, drafts, and executes within a declared autonomy level; a human owns
the process, approves the risky step, and remains accountable for the outcome.

```mermaid
graph TD
    subgraph gov["Governance"]
        AGENT["Serv8:Agent<br/>(owner, binding, gate)"]
    end
    subgraph def["Definition"]
        CAT["Serv8:Catalog<br/>(catalogue, SLA, calendars)"]
    end
    subgraph record["System of record"]
        TKT["Serv8:Ticket<br/>(incidents, requests)"]
        CMDB["Serv8:CMDB<br/>(estate, graph)"]
        PRB["Serv8:Problem<br/>(causes, KEDB)"]
    end
    subgraph act["Acting on the record"]
        CHG["Serv8:Change<br/>(change, release)"]
        SEC["Serv8:SecOps<br/>(incidents, containment)"]
        SUP["Serv8:Supplier<br/>(suppliers, contracts)"]
    end
    subgraph report["Reporting and improvement"]
        OPS["Serv8:Ops<br/>(SLA, capacity)"]
        CSI["Serv8:CSI<br/>(improvement)"]
    end
    MCP["Serv8:MCP<br/>(tool surface)"]

    TKT --> AGENT
    CHG --> AGENT
    SEC --> AGENT
    AGENT --> CAT
    TKT --> CAT
    CHG --> CMDB
    PRB --> TKT
    OPS --> TKT
    CSI --> OPS
    MCP -.-> AGENT
```

## Why the vertical exists

Three problems drive the design.

**Process tooling is not machine-readable.** Conventional ITSM suites store
tickets, assets, and SLAs in a schema optimised for forms. An agent cannot reason
over "which service does this ticket belong to, what SLA covers it, which CIs does
it depend on, who approved the last change to those CIs" without a purpose-built
join for each question. Serv8 puts the catalogue, the contracts, the CMDB graph,
and the change history in one queryable domain with a stable public API.

**Automation without accountability cannot ship.** An agent that closes tickets,
rotates credentials, or approves a production change without a named human in the
chain cannot pass an audit. The vertical therefore models the owner, the executor,
the autonomy level, and the approval record as first-class data - not as a
checkbox on a workflow definition.

**The platform already provides the hard parts.** Identity, least-privilege
machine credentials, tamper-evident audit, durable event delivery, workflow
orchestration, scheduling, and human-approval state all exist in the Sentin8
plane. Serv8 does not reimplement any of them; it contributes the ITSM domain
model and the process bindings.

## The autonomy ladder

An agent's authority is a position on a four-rung ladder, and the position is
earned.

| Level | What it may do |
|---|---|
| `shadow` | Read and recommend. No write scope is granted. |
| `advise` | Read, and make its advice visible to the owner. Still no write. |
| `execute_gated` | Write, but every write waits for a recorded human decision. |
| `execute_auto` | Write without a per-action approval, within its declared bounds. |

A new binding is created at `shadow`. Every promotion moves exactly one rung,
requires an evidence reference, and is the process owner's decision. There is no
path that skips a step, and the guard rejects a multi-level jump and an
evidence-free promotion alike.

## What an agent may actually do

The effective capability is the **intersection** of four independent grants, each
owned by a different person:

- the scopes the caller's token carries - issued by the identity plane;
- the tools the agent's allowlist permits - written by its maintainer;
- the autonomy the binding was promoted to - the process owner's decision;
- the risk classes the binding was not told to park - a risk decision.

Widening any one alone grants nothing. A token with every scope in the world does
not promote a binding; the top of the ladder does not conjure a scope.

## Fail closed

A missing binding, a missing owner, and an absent confidence all resolve to deny
or park. None of them resolves to allow.

This is not a convention the handlers follow - it is the shape of the evaluation.
The gate begins from "no" and each input can only take away, and the exhaustive
matrix over every autonomy level, every risk class, and both gating states is
enumerated in the test suite, because the claim is universal and the table is
small enough that sampling it would be an excuse.

## Where to go next

- **[Products](/docs/products/agent/)** - one dossier per service: what it does,
  its architecture, its business rules.
- **[Security](/docs/security/)** - the platform guarantee every request inherits.
- **[SDK](/docs/sdk/)** - the facade and the contract crates every service
  compiles against.
- **[Reference](/docs/reference/)** - the harvested long-form docs, re-rendered
  from each service's own repository on every build.
