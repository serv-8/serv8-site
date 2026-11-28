---
sidebar_position: 1
---

# Serv8:Secops - the act plane

Information security incidents, containment, and revocation.

## What it owns

- Signal ingestion from the detection plane, correlated into candidate incidents
- Security incidents with a state and verdict that are set together
- Containment actions, serialised per case and never applied without approval
- Revocations that withdraw access in response to an incident
- Duplicate verdicts that must name the case they duplicate

## Full documentation

The complete detail lives in this product's sub-pages:

- [Architecture (DDD)](design) - harvested from the service's repository at build time.
- [Business rules (BRD)](business) - harvested from the service's repository at build time.
- [Security](security) - harvested from the service's repository at build time.
- [Overview (repo README)](/docs/reference/secops/) - the maintainer's README in the consolidated reference section.
