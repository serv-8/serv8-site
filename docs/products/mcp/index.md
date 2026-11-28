---
sidebar_position: 1
---

# Serv8:Mcp - the surface plane

The fleet's operations, exposed as tools over the Model Context Protocol.

## What it owns

- A declared tool registry, off unless an environment administrator enables it
- Each tool call forwarded to the owning service with the caller's own credential
- A host allowlist, so the adapter reaches only the services it was told about
- No tables and no tenant context: the adapter is a signpost, not a gate

## Full documentation

The complete detail lives in this product's sub-pages:

- [Architecture (DDD)](design) - harvested from the service's repository at build time.
- [Business rules (BRD)](business) - harvested from the service's repository at build time.
- [Security](security) - harvested from the service's repository at build time.
- [Overview (repo README)](/docs/reference/mcp/) - the maintainer's README in the consolidated reference section.
