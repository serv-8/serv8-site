---
sidebar_position: 1
---

# Serv8:Ticket - the record plane

Incidents and service requests, from any channel, on three clocks.

## What it owns

- Channel-agnostic intake with an authenticating adapter per channel
- A closed ticket lifecycle, with the state vocabulary the tenant edits
- The three clocks - time to own, time to update, time to resolve - computed once and denormalised
- Gated resolution: the agent asks, and a park leaves the ticket in a state it cannot advance
- Major incidents, with one open declaration per service
- Standard requests and their fulfilment, validated against the catalogue's request contract

## Full documentation

The complete detail lives in this product's sub-pages:

- [Architecture (DDD)](design) - harvested from the service's repository at build time.
- [Business rules (BRD)](business) - harvested from the service's repository at build time.
- [Security](security) - harvested from the service's repository at build time.
- [Overview (repo README)](/docs/reference/ticket/) - the maintainer's README in the consolidated reference section.
