---
sidebar_position: 1
---

# Serv8 SDK

One crate namespace, consumed as `serv8::{leaf}::{kind}`:

```rust
use serv8::agent::contracts::AutonomyLevel;
use serv8::ticket::contracts::TicketState;
```

## What is in it

| Crate | Contents |
|---|---|
| `serv8` (facade) | The namespace every consumer imports through |
| `serv8-agent-contracts` | The autonomy ladder, risk classes, binding resolution, gate verdicts |
| `serv8-catalog-contracts` | Catalogue items, commitments, targets, escalation rules, calendars |
| `serv8-ticket-contracts` | Ticket states, clocks, event names |
| `serv8-problem-contracts` | Cluster and known-error shapes |
| `serv8-cmdb-contracts` | CI classes, edge kinds, traversal directions |
| `serv8-change-contracts` | Change types, assessment outcomes, deployment verdicts |
| `serv8-secops-contracts` | Security incident states and containment kinds |
| `serv8-ops-contracts` | Availability targets, capacity kinds, breach metrics |
| `serv8-supplier-contracts` | Supplier and contract shapes |
| `serv8-csi-contracts` | Improvement and finding shapes |
| `serv8-mcp-contracts` | Tool declarations and the JSON-RPC envelope |
| `serv8-validate` | The form-time validation plane |

The facade re-exports contracts only. It stays dependency-light so a consumer can
adopt the vertical's vocabulary without the platform stack.

## The form-time validation plane

`serv8::validate` evaluates a declarative workflow against a form's current
values, with no side effect:

```rust
use serv8::validate::{Effect, FieldEffect, Rule, Value, Workflow};

let workflow = Workflow::new(vec![Rule {
    criteria: vec![("priority".into(), "1".into())],
    effects: vec![FieldEffect::new("impact", Effect::Required)],
}]);

let outcome = workflow.evaluate(&[("priority".into(), Value::Text("1".into()))]);
assert!(outcome.is_required("impact"));
```

A renderer turns the projection into a screen; a submission path turns it into a
check. Both read the same answer, which is the point - a rule enforced on submit
but not shown is a trap, and a rule shown but not enforced is decoration.

## The event envelope validator

A consumer acts from the envelope alone. `validate_envelope` refuses all six ways
an envelope can fail to serve that purpose: a type that is not in the
four-segment form a consumer subscribes by, a type naming another vertical, a
missing environment, a missing correlation id, a producer that does not name
itself, and a missing idempotency key - the one that turns a redelivery into a
second effect.
