---
sidebar_position: 1
---

# Samples

First calls against a running serv8 deployment, from cURL.

## 1. Ask the gate before an agent writes

This is the call every domain service makes before applying an agent-originated
write. The answer is a verdict, never a boolean:

```bash
curl -s -X POST https://agent.serv.sentin8.dev/v1/gate/evaluate \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "agent_name": "serv8-ops",
    "action": "ticket.resolve",
    "risk_class": "write",
    "confidence_bp": 8200,
    "record_ref": "INC-1041",
    "idempotency_key": "run-77/tool-call-3",
    "correlation_id": "5f2c9a1e-0e4b-4a7a-9f0d-2e5b7c1a3d88"
  }'
```

```json
{"result":"allow","reason":null,"gate_decision_id":"..."}
```

Three other outcomes are possible and each means something different:

| Result | Meaning |
|---|---|
| `allow` | The run may proceed. |
| `park` | A human must decide. The reason names which bound tripped. |
| `deny` | The binding, the owner, or the autonomy level forbids the write. |

A `deny` for `no_owner` is not a bug in the request. It means the process the
agent is bound to has no accountable human, and the governance plane refuses to
let a delegation exist without one.

## 2. Read the owner coverage

```bash
curl -s https://agent.serv.sentin8.dev/v1/owners/coverage \
  -H "Authorization: Bearer $TOKEN"
```

Every process is returned with its owner, whether that owner still resolves in
the identity plane, and whether a backup is named. A process with no owner is
returned as a gap rather than hidden, because that is the condition the system
refuses to bind against.

## 3. Resolve the commitment that covers a ticket

The catalogue is the single implementation of selection precedence, so a consumer
records a decision rather than guessing:

```bash
curl -s -X POST https://catalog.serv.sentin8.dev/v1/resolve-commitment \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "request_type": "incident",
    "priority": 1,
    "item_id": "0b7c1e8e-0000-4000-8000-000000000010",
    "channel": "phone"
  }'
```

The response names the commitment that applies and the rule that matched it, so a
later reviewer can see why this ticket got this SLA.

## 4. Compute a deadline

No service reimplements calendar arithmetic. Every deadline in the vertical comes
from this one endpoint:

```bash
curl -s -G https://catalog.serv.sentin8.dev/v1/deadline \
  -H "Authorization: Bearer $TOKEN" \
  --data-urlencode "service_level_id=$SLA" \
  --data-urlencode "start=2026-03-02T09:00:00Z" \
  --data-urlencode "metric=ttr" \
  --data-urlencode "request_type=incident" \
  --data-urlencode "priority=1"
```

## 5. Ask the CMDB what a change would touch

```bash
curl -s -X POST https://cmdb.serv.sentin8.dev/v1/blast-radius \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"root_ci":"0b7c1e8e-0000-4000-8000-000000000020","depth":4}'
```

The response carries the affected items, the graph revision it was computed
against, whether that revision is current, and whether the walk was truncated by
the depth cap. A stale answer is still returned - it is the best available - but
it is marked, which is the difference between a consumer using it knowingly and
using it blind.
