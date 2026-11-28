import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "health",
      link: {
        type: "doc",
        id: "api/ops/serv-8-ops",
      },
      items: [
        {
          type: "doc",
          id: "api/ops/health",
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
        id: "api/ops/serv-8-ops",
      },
      items: [
        {
          type: "doc",
          id: "api/ops/operational-status",
          label: "`GET /v1/internal/status`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "availability",
      link: {
        type: "doc",
        id: "api/ops/serv-8-ops",
      },
      items: [
        {
          type: "doc",
          id: "api/ops/list-availability-targets",
          label: "`GET /v1/availability-targets`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/ops/put-availability-target",
          label: "`PUT /v1/availability-targets`",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "api/ops/list-dr-tests",
          label: "`GET /v1/dr-tests`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/ops/record-dr-result",
          label: "`POST /v1/dr-tests/{id}/result`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "capacity",
      link: {
        type: "doc",
        id: "api/ops/serv-8-ops",
      },
      items: [
        {
          type: "doc",
          id: "api/ops/list-capacity-forecasts",
          label: "`GET /v1/capacity/forecasts`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/ops/decide-forecast",
          label: "`POST /v1/capacity/forecasts/{id}/decide`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/ops/run-capacity-forecast",
          label: "`POST /v1/internal/capacity-forecast`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "breach",
      link: {
        type: "doc",
        id: "api/ops/serv-8-ops",
      },
      items: [
        {
          type: "doc",
          id: "api/ops/list-breach-risk",
          label: "`GET /v1/breach-risk`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/ops/sla-scan",
          label: "`POST /v1/internal/sla-scan`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "signals",
      link: {
        type: "doc",
        id: "api/ops/serv-8-ops",
      },
      items: [
        {
          type: "doc",
          id: "api/ops/ingest-signal",
          label: "`POST /v1/signals`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "reports",
      link: {
        type: "doc",
        id: "api/ops/serv-8-ops",
      },
      items: [
        {
          type: "doc",
          id: "api/ops/create-report",
          label: "`POST /v1/reports`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/ops/get-report",
          label: "`GET /v1/reports/{id}`",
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
          id: "api/ops/render-page",
          label: "`GET /v1/admin/ui/{page}`",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
