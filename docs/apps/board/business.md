---
title: "Serv8:Board - Business rules (BRD)"
sidebar_label: "Business rules (BRD)"
mdx:
  format: md
custom_edit_url: https://github.com/serv-8/serv8-board/edit/main/BUSINESS.md
---
# Serv8:Board - Business Requirements & Functionality

> Audience: capacity and availability owners, service owners, operations.

## 1. Business Purpose

- Put the SLA breach watch, availability targets, capacity forecasts and DR
  results in one place, because they are read together.
- Show only the numbers the services computed, so there is one answer to one
  question.
- Let an operator record the two facts that are theirs to record: a forecast
  decision and a DR result.

## 2. Scope

**In scope:** breach watch; availability targets with RTO/RPO; capacity
forecasts with accept/dismiss; DR tests with pass/fail; the per-period report
read.

**Out of scope:** recomputing any figure; any ticket, change or definition edit.

## 3. Users and What They Need

| Role | Need | Board capability |
|---|---|---|
| Availability owner | See what is about to breach | Breach watch with probability |
| Availability owner | Review continuity commitments | RTO/RPO per target |
| Capacity owner | Act on a projection | Forecast accept/dismiss |
| Operations | Prove DR works | DR test recording |

## 4. Functional Requirements

| ID | Requirement |
|---|---|
| BR-BOARD-01 | The breach watch lists per-ticket, per-metric probability and reason, sorted by probability. |
| BR-BOARD-02 | Availability targets show target %, RTO and RPO per item. |
| BR-BOARD-03 | Capacity forecasts show the projected utilisation and allow accept/dismiss. |
| BR-BOARD-04 | DR tests show their state and allow recording a pass/fail with evidence. |
| BR-BOARD-05 | No figure is recomputed client-side. |
| BR-BOARD-06 | A refused write names the operations scope that would allow it. |

## 5. Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-BOARD-01 | Bootstrap fails closed on an unknown host. |
| NFR-BOARD-02 | No client-held token. |
| NFR-BOARD-03 | Widget and client tests cover the fail-closed path and each wire path. |

## 6. Traceability

| Requirement | FitSM process / serv8 service |
|---|---|
| BR-BOARD-01 | SLM / `serv8-ops` (breach watch) |
| BR-BOARD-02 | SACM (continuity) / `serv8-ops` |
| BR-BOARD-03 | CAPM / `serv8-ops` |
| BR-BOARD-04 | SACM (DR) / `serv8-ops` |
| BR-BOARD-05..06 | Cross-cutting (SLM "computed once", Shield) |

## 7. Success Criteria

| KPI | Target |
|---|---|
| Client-side recomputation of a service figure | zero |
| Breach risk visible before the promise is missed | the majority of at-risk tickets |
| DR tests with a recorded result | 100 percent of scheduled tests |

