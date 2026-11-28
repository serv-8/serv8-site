---
sidebar_position: 1
---

# Serv8:Cmdb - the record plane

The recorded estate and the dependency graph every change is assessed against.

## What it owns

- Configuration items with a forward-only lifecycle and a retained identity after retirement
- Typed dependency edges, including pass-through hops and positional breakouts
- Graph traversal producing a blast radius, with depth, truncation and completeness reported
- A blast cache stamped against the graph revision it was computed at
- Discovery runs, observations, and drift findings reconciled by a bounded, per-finding decision
- Quarantine: an isolation action for the security plane, with append-only evidence

## Full documentation

The complete detail lives in this product's sub-pages:

- [Architecture (DDD)](design) - harvested from the service's repository at build time.
- [Business rules (BRD)](business) - harvested from the service's repository at build time.
- [Security](security) - harvested from the service's repository at build time.
- [Overview (repo README)](/docs/reference/cmdb/) - the maintainer's README in the consolidated reference section.
