import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "health",
      link: {
        type: "doc",
        id: "api/change/serv-8-change",
      },
      items: [
        {
          type: "doc",
          id: "api/change/health",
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
        id: "api/change/serv-8-change",
      },
      items: [
        {
          type: "doc",
          id: "api/change/operational-status",
          label: "`GET /v1/internal/status`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "changes",
      link: {
        type: "doc",
        id: "api/change/serv-8-change",
      },
      items: [
        {
          type: "doc",
          id: "api/change/list-changes",
          label: "`GET /v1/changes`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/change/create-change",
          label: "`POST /v1/changes`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/change/assess-change",
          label: "`POST /v1/changes/{id}/assess`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/change/auto-approve",
          label: "`POST /v1/changes/{id}/auto-approve`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "release",
      link: {
        type: "doc",
        id: "api/change/serv-8-change",
      },
      items: [
        {
          type: "doc",
          id: "api/change/create-deployment",
          label: "`POST /v1/deployments`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/change/record-health",
          label: "`POST /v1/deployments/{id}/health`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/change/create-release",
          label: "`POST /v1/releases`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "internal",
      link: {
        type: "doc",
        id: "api/change/serv-8-change",
      },
      items: [
        {
          type: "doc",
          id: "api/change/apply-approval",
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
          id: "api/change/render-page",
          label: "`GET /v1/admin/ui/{page}`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "validation",
      items: [
        {
          type: "doc",
          id: "api/change/validate-change",
          label: "`POST /v1/validate/change`",
          className: "api-method post",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
