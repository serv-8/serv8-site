import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "health",
      link: {
        type: "doc",
        id: "api/ticket/serv-8-ticket",
      },
      items: [
        {
          type: "doc",
          id: "api/ticket/health",
          label: "`GET /v1/health`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "status",
      link: {
        type: "doc",
        id: "api/ticket/serv-8-ticket",
      },
      items: [
        {
          type: "doc",
          id: "api/ticket/operational-status",
          label: "`GET /v1/internal/status`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "counts",
      link: {
        type: "doc",
        id: "api/ticket/serv-8-ticket",
      },
      items: [
        {
          type: "doc",
          id: "api/ticket/count-open-demand",
          label: "`GET /v1/counts/open-demand`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "validation",
      link: {
        type: "doc",
        id: "api/ticket/serv-8-ticket",
      },
      items: [
        {
          type: "doc",
          id: "api/ticket/put-workflow",
          label: "`PUT /v1/validation/{resource_kind}`",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "api/ticket/project",
          label: "`POST /v1/validation/{resource_kind}/project`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "manual",
      link: {
        type: "doc",
        id: "api/ticket/serv-8-ticket",
      },
      items: [
        {
          type: "doc",
          id: "api/ticket/deadline-freshness",
          label: "`GET /v1/incidents/deadline-freshness`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "requests",
      link: {
        type: "doc",
        id: "api/ticket/serv-8-ticket",
      },
      items: [
        {
          type: "doc",
          id: "api/ticket/create-request-item",
          label: "`POST /v1/requests`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/ticket/fulfil-request-item",
          label: "`POST /v1/requests/{id}/fulfil`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "links",
      link: {
        type: "doc",
        id: "api/ticket/serv-8-ticket",
      },
      items: [
        {
          type: "doc",
          id: "api/ticket/list-links",
          label: "`GET /v1/incidents/{id}/links`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/ticket/create-link",
          label: "`POST /v1/incidents/{id}/links`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "reconciliation",
      link: {
        type: "doc",
        id: "api/ticket/serv-8-ticket",
      },
      items: [
        {
          type: "doc",
          id: "api/ticket/get-in-flight",
          label: "`GET /v1/incidents/{id}/in-flight`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/ticket/reconcile-agent-in-flight",
          label: "`POST /v1/internal/reconcile-agent-in-flight`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "intake",
      link: {
        type: "doc",
        id: "api/ticket/serv-8-ticket",
      },
      items: [
        {
          type: "doc",
          id: "api/ticket/intake",
          label: "`POST /v1/intake/{channel}`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "tickets",
      link: {
        type: "doc",
        id: "api/ticket/serv-8-ticket",
      },
      items: [
        {
          type: "doc",
          id: "api/ticket/list-tickets",
          label: "`GET /v1/incidents`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/ticket/get-ticket",
          label: "`GET /v1/incidents/{id}`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/ticket/triage-ticket",
          label: "`PATCH /v1/incidents/{id}`",
          className: "api-method patch",
        },
        {
          type: "doc",
          id: "api/ticket/list-messages",
          label: "`GET /v1/incidents/{id}/messages`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/ticket/append-message",
          label: "`POST /v1/incidents/{id}/messages`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/ticket/transition-ticket",
          label: "`POST /v1/incidents/{id}/transition`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "gated",
      link: {
        type: "doc",
        id: "api/ticket/serv-8-ticket",
      },
      items: [
        {
          type: "doc",
          id: "api/ticket/resolve-ticket",
          label: "`POST /v1/incidents/{id}/resolve`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "major",
      link: {
        type: "doc",
        id: "api/ticket/serv-8-ticket",
      },
      items: [
        {
          type: "doc",
          id: "api/ticket/list-major-incidents",
          label: "`GET /v1/major-incidents`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/ticket/declare-major-incident",
          label: "`POST /v1/major-incidents`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "internal",
      link: {
        type: "doc",
        id: "api/ticket/serv-8-ticket",
      },
      items: [
        {
          type: "doc",
          id: "api/ticket/write-deadlines",
          label: "`PATCH /v1/incidents/{id}/deadlines`",
          className: "api-method patch",
        },
        {
          type: "doc",
          id: "api/ticket/apply-approval",
          label: "`POST /v1/internal/approvals/{id}/apply`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "admin",
      items: [
        {
          type: "doc",
          id: "api/ticket/render-page",
          label: "`GET /v1/admin/ui/{page}`",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
