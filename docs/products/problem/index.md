---
sidebar_position: 1
---

# Serv8:Problem - the record plane

Root causes, recurrence, and the workarounds agents read at triage.

## What it owns

- Recurrence clustering over incident embeddings, producing candidates rather than problems
- A promotion guard: a cluster becomes a problem only through a recorded human decision
- The known error database, where only a published workaround may be matched
- A bounded exact-scan fallback so a broken vector index slows analysis without stopping it
- An explicit, resumable re-embed operator run for a pinned model change

## Full documentation

The complete detail lives in this product's sub-pages:

- [Architecture (DDD)](design) - harvested from the service's repository at build time.
- [Business rules (BRD)](business) - harvested from the service's repository at build time.
- [Security](security) - harvested from the service's repository at build time.
- [Overview (repo README)](/docs/reference/problem/) - the maintainer's README in the consolidated reference section.
