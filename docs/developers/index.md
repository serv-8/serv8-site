---
sidebar_position: 1
---

# Get started

Serv8 is eleven Rust services plus a shared SDK. Each is an independent
repository under [github.com/serv-8](https://github.com/serv-8).

## Build one service

Every service is self-contained. Clone any one and build it:

```bash
git clone https://github.com/serv-8/serv8-ticket
cd serv8-ticket
cargo build
cargo test
```

The service pulls the Sentin8 platform SDK and the Serv8 vertical SDK from their
pinned git tags. Nothing else is needed to compile.

## Run the whole fleet

The group repository carries the deployment contract:

```bash
git clone https://github.com/serv-8/serv8
cd serv8
cat catalog.json        # the captain catalogue entries
cat registry.md         # the enrollment contract
```

`catalog.json` names each service's binary and its database environment variable.
Each service's own `service-registration.json` carries its identity, subdomain,
health path, exposure, and start priority. Everything else - scopes, event
triggers, schedules, SQL migrations, grants - is emitted by the binary itself:

```bash
./serv8-ticket --print-registration --section=service
./serv8-ticket --print-registration --section=sql_migrations
./serv8-ticket --print-registration --section=openapi
```

Nothing about a service is compiled into the platform. That is what makes a
service upgradable without redeploying the plane.

## Check the fleet before deploying it

The group repository ships the checks that answer "does the fleet agree with
itself":

```bash
./scripts/fleet-check.py enroll   # would this fleet enroll?
./scripts/fleet-check.py drift    # does the code still match the documents?
./scripts/sqlcheck.sh ticket      # does the migration apply, and does it isolate?
```

The enrollment check refuses a catalogued service with no directory, a
registration naming a binary that does not exist, two services claiming one
subdomain, and a start priority that lets a dependent start before what it depends
on.

The drift check compares each migration with the tables its `DESIGN.md` names and
each service's emitted events with the contracts crate. A design document that has
quietly stopped describing the code is worse than no design document, because
people trust it.

## Talk to a service

Every service speaks the same authentication contract: a platform workload
presents its enrolled client certificate, everything else presents a bearer token,
and the resulting `AuthContext` carries the tenant every query is scoped to.

```bash
curl -s https://ticket.serv.sentin8.dev/v1/health
# {"status":"ok","service":"serv8:ticket"}

curl -s -H "Authorization: Bearer $TOKEN" \
     https://ticket.serv.sentin8.dev/v1/incidents
```

A request that cannot resolve a tenant is refused with 403, never defaulted.
Serving a request without a tenant context is the class of defect row-level
security exists to prevent.
