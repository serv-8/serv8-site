---
sidebar_position: 1
---

# The serv8 apps

Five Flutter experiences for the five kinds of person serv8 serves - the desk
responder, the requester, the administrator, the operations owner, and the
approver. Every one is thin by design: all backend access rides the
Sentin8:BFF proxy, no token reaches a client bundle, and each app requests only
the scopes that cover its calls.

| App | Who it serves |
|---|---|
| [Serv8:Desk](/docs/apps/desk) | Service desk, problem, config, change and security staff - the staff workbench |
| [Serv8:Portal](/docs/apps/portal) | Requesters and customers - raise and track demand, self-help |
| [Serv8:Admin](/docs/apps/admin) | Environment admins, service owners, process owners - the definition and governance console |
| [Serv8:Board](/docs/apps/board) | Availability, capacity and operations owners - the operations board |
| [Serv8:Approvals](/docs/apps/approvals) | Process owners and CAB members - the human decision queue |

Every app boots fail-closed: `fetchRuntimeContext()` resolves the instance from
the app's own origin, and an unknown host renders an error scaffold rather than
a guessed instance. Branding derives from the runtime context (instance → org →
slug), and the sign-in redirect goes through a conditional-import seam so the
widget tree loads on the Dart VM for tests.

## Two surfaces, one definition

The apps are the **role-level** surface - they compose cross-record work for a
person. The per-service SDUI pages served by `GET /v1/admin/ui/{page}` and
rendered by Sentin8:Dash remain the **field-level** admin surface. The two do
not overlap, and neither is a second source of truth: both write through the
service that owns the record.
