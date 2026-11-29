---
title: "Serv8:Board - Architecture (DDD)"
sidebar_label: "Architecture (DDD)"
mdx:
  format: md
custom_edit_url: https://github.com/serv-8/serv8-board/edit/main/DESIGN.md
---
# Serv8:Board - Detailed Design Document

## 1. Scope & Context

**Owned by the board:** the operations UX (breach watch, availability, capacity,
DR, report read), the client contract layer (`lib/models.dart`), and the BFF call
surface (`lib/board_client.dart`).

**Explicitly NOT owned:**

| Concern | Owner |
|---|---|
| Breach-probability math, capacity forecast, availability targets | `serv8-ops` |
| Deadline computation | `serv8-catalog` (business hours) + `serv8-ticket` |
| Token custody, proxy | Sentin8:BFF |

## 2. Runtime Architecture

```mermaid
graph TD
    RC["fetchRuntimeContext"] --> AUTH["BffAuthProvider.init"] --> CTX["BoardContext"]
    CTX --> SHELL["BoardShell"] --> BOARD["BoardPage"]
    BOARD --> CLIENT["BoardClient"] --> TRANS["BffTransport"]
    TRANS -->|"/proxy/ops/v1/..."| BFF["Sentin8:BFF"] --> OPS["serv8-ops"]
```

## 3. Data Model

The board owns no tables and computes nothing. Every displayed number is the
service's stored value.

## 4. API Surface

| Method | Proxy path | Purpose |
|---|---|---|
| GET | `/proxy/ops/v1/breach-risk` | breach watch |
| GET/PUT | `/proxy/ops/v1/availability-targets` | availability |
| GET | `/proxy/ops/v1/capacity/forecasts` | forecasts |
| POST | `/proxy/ops/v1/capacity/forecasts/{id}/decide` | forecast decision |
| GET | `/proxy/ops/v1/dr-tests` | DR tests |
| POST | `/proxy/ops/v1/dr-tests/{id}/result` | DR result |
| GET | `/proxy/ops/v1/reports/{id}` | service report |

## 5. Cross-Cutting Concerns

- **Authentication.** Cookie-only on the browser; CSRF rides mutations.
- **Platform seam.** Sign-in redirect via `web_redirect.dart` (conditional
  import).
- **Errors.** `BoardApiException` names the operations scope on a 403.

## 6. Failure Modes & Recovery

| Failure | Behaviour |
|---|---|
| Unknown instance host | Fail-closed scaffold |
| A panel's service is down | That panel shows a retry; the others still render |
| A forecast decision refused | Named scope shown |

## 7. Concurrency & Performance Model

Four reads fan out in parallel on mount, each its own `AsyncView`, so a slow
capacity service does not block the breach watch. Mutations refresh all four so
the board is internally consistent after a write.

## 8. Invariants

1. No client-side recomputation of a service figure.
2. The only writes are recorded facts (forecast decision, DR result).
3. No client-held token.
4. Bootstrap fails closed.

## 9. Testing Strategy

- **Widget:** fail-closed scaffold.
- **Client:** the breach watch decodes the service's probability verbatim; a DR
  result and a forecast decision hit their routes; `DrTest.passed` is unit
  tested.

## 10. Open Questions

- **Live refresh.** The ops service emits signals; the board could subscribe
  through the BFF SSE tier rather than refresh on demand. Deferred.
- **Report rendering.** The per-period report is read by id; a rendered report
  view is a later story.

