---
sidebar_position: 1
---

# Serv8:Change - the act plane

Change and release management, assessed against a real blast radius.

## What it owns

- Change types with required implementation and rollback plans
- Assessment against a CMDB blast radius, stamped with the revision it was computed at
- The approval chain, including an auto-approval path bounded by the radius and the risk level
- Release units and the deployments that carry them
- Deployment verification as a declared set of health checks

## Full documentation

The complete detail lives in this product's sub-pages:

- [Architecture (DDD)](design) - harvested from the service's repository at build time.
- [Business rules (BRD)](business) - harvested from the service's repository at build time.
- [Security](security) - harvested from the service's repository at build time.
- [Overview (repo README)](/docs/reference/change/) - the maintainer's README in the consolidated reference section.
