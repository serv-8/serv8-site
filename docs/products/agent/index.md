---
sidebar_position: 1
---

# Serv8:Agent - the governance plane

The governance plane - who owns a process, what an agent may do, who approved it.

## What it owns

- The process register and the owner chain, with inheritance through a parent process
- Agent bindings: which agent acts on which process, at which autonomy level
- The four-rung autonomy ladder, promoted one rung at a time with evidence
- The gate ledger: every evaluation, whether it allowed, parked or denied
- The claim, delegate, suspend and decide hand-off on a parked gate
- Owner-validity and coverage reporting, including the cross-environment fan-out

## Full documentation

The complete detail lives in this product's sub-pages:

- [Architecture (DDD)](design) - harvested from the service's repository at build time.
- [Business rules (BRD)](business) - harvested from the service's repository at build time.
- [Security](security) - harvested from the service's repository at build time.
- [Overview (repo README)](/docs/reference/agent/) - the maintainer's README in the consolidated reference section.
