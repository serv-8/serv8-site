import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "health",
      link: {
        type: "doc",
        id: "api/agent/serv-8-agent",
      },
      items: [
        {
          type: "doc",
          id: "api/agent/health",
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
        id: "api/agent/serv-8-agent",
      },
      items: [
        {
          type: "doc",
          id: "api/agent/operational-status",
          label: "`GET /v1/internal/status`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "processes",
      link: {
        type: "doc",
        id: "api/agent/serv-8-agent",
      },
      items: [
        {
          type: "doc",
          id: "api/agent/list-owners",
          label: "`GET /v1/owners`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/agent/list-processes",
          label: "`GET /v1/processes`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/agent/create-process",
          label: "`POST /v1/processes`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/agent/set-owner",
          label: "`PUT /v1/processes/{id}/owner`",
          className: "api-method put",
        },
      ],
    },
    {
      type: "category",
      label: "bindings",
      link: {
        type: "doc",
        id: "api/agent/serv-8-agent",
      },
      items: [
        {
          type: "doc",
          id: "api/agent/list-bindings",
          label: "`GET /v1/bindings`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/agent/create-binding",
          label: "`POST /v1/bindings`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/agent/resolve-binding",
          label: "`GET /v1/bindings/resolve`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/agent/demote-binding",
          label: "`POST /v1/bindings/{id}/demote`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/agent/promote-binding",
          label: "`POST /v1/bindings/{id}/promote`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/agent/suspend-binding",
          label: "`POST /v1/bindings/{id}/suspend`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "gate",
      link: {
        type: "doc",
        id: "api/agent/serv-8-agent",
      },
      items: [
        {
          type: "doc",
          id: "api/agent/list-gate-decisions",
          label: "`GET /v1/gate/decisions`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/agent/claim-gate",
          label: "`POST /v1/gate/decisions/{id}/claim`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/agent/decide-gate",
          label: "`POST /v1/gate/decisions/{id}/decide`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/agent/delegate-gate",
          label: "`POST /v1/gate/decisions/{id}/delegate`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/agent/suspend-gate",
          label: "`POST /v1/gate/decisions/{id}/suspend`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/agent/evaluate-gate",
          label: "`POST /v1/gate/evaluate`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/agent/list-parked",
          label: "`GET /v1/gate/parked`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/agent/parked-summary",
          label: "`GET /v1/gate/parked/summary`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "admin",
      items: [
        {
          type: "doc",
          id: "api/agent/render-page",
          label: "`GET /v1/admin/ui/{page}`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "audit",
      items: [
        {
          type: "doc",
          id: "api/agent/correlation-trail",
          label: "`GET /v1/audit/correlation/{correlation_id}`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "owners",
      items: [
        {
          type: "doc",
          id: "api/agent/check-owner-validity",
          label: "`POST /v1/internal/owner-validity`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/agent/owner-coverage",
          label: "`GET /v1/owners/coverage`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/agent/coverage-fan-out",
          label: "`POST /v1/owners/coverage/fan-out`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "validation",
      items: [
        {
          type: "doc",
          id: "api/agent/validate-binding",
          label: "`POST /v1/validate/binding`",
          className: "api-method post",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
