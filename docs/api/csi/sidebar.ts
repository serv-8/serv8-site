import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "health",
      link: {
        type: "doc",
        id: "api/csi/serv-8-csi",
      },
      items: [
        {
          type: "doc",
          id: "api/csi/health",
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
        id: "api/csi/serv-8-csi",
      },
      items: [
        {
          type: "doc",
          id: "api/csi/operational-status",
          label: "`GET /v1/internal/status`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "improvements",
      link: {
        type: "doc",
        id: "api/csi/serv-8-csi",
      },
      items: [
        {
          type: "doc",
          id: "api/csi/list-improvements",
          label: "`GET /v1/improvements`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/csi/create-improvement",
          label: "`POST /v1/improvements`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/csi/complete-improvement",
          label: "`POST /v1/improvements/{id}/complete`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "findings",
      link: {
        type: "doc",
        id: "api/csi/serv-8-csi",
      },
      items: [
        {
          type: "doc",
          id: "api/csi/list-findings",
          label: "`GET /v1/findings`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/csi/promote-finding",
          label: "`POST /v1/findings/{id}/promote`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/csi/run-scan",
          label: "`POST /v1/internal/scan`",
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
          id: "api/csi/render-page",
          label: "`GET /v1/admin/ui/{page}`",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
