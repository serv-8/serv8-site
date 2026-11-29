---
sidebar_position: 1
title: "Serv8:Board - Product guide"
sidebar_label: "Product guide"
mdx:
  format: md
custom_edit_url: https://github.com/serv-8/serv8-board/edit/main/PRODUCT.md
---
# Serv8:Board - the operations board

The availability, capacity and breach view, in one place.

## What it demonstrates

- **One board, not four tabs.** "Is the SLA at risk, and is there headroom to
  fix it?" is one question. The board puts the breach watch, availability
  targets, capacity forecasts and DR tests on one screen so the operator does
  not click through the answer.
- **Displayed, never re-derived.** Every number is a service-stored fact: the
  breach probability, the utilisation projection, the RTO/RPO pair. The client
  shows them and computes nothing, because a second implementation of the math
  is a second answer to one question.
- **Recorded facts are the only writes.** Accepting a forecast and recording a
  DR result are recorded facts, not computed ones, so the board cannot become a
  second source of the SLA math.

## Who it serves

| Role | What they do |
|---|---|
| Capacity and availability owner | Set targets, review forecasts, raise scaling actions |
| Service owner | Watch the breach risk and the availability trend |
| Executive | Read the per-period service report |
| Operations on-call | Run and record DR tests |

## What it never does

- It never recomputes a breach probability, forecast or availability figure.
- It never resolves a ticket or edits a definition.
- It never holds a token.

## Full documentation

- `DESIGN.md` - the architecture and the BFF contract
- `BUSINESS.md` - the requirements
- `SECURITY.md` - the platform security model this app inherits

