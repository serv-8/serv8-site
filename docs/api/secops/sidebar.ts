import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "health",
      link: {
        type: "doc",
        id: "api/secops/serv-8-secops",
      },
      items: [
        {
          type: "doc",
          id: "api/secops/health",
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
        id: "api/secops/serv-8-secops",
      },
      items: [
        {
          type: "doc",
          id: "api/secops/operational-status",
          label: "`GET /v1/internal/status`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "signals",
      link: {
        type: "doc",
        id: "api/secops/serv-8-secops",
      },
      items: [
        {
          type: "doc",
          id: "api/secops/ingest-signal",
          label: "`POST /v1/signals`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "cases",
      link: {
        type: "doc",
        id: "api/secops/serv-8-secops",
      },
      items: [
        {
          type: "doc",
          id: "api/secops/list-cases",
          label: "`GET /v1/security-incidents`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/secops/open-case",
          label: "`POST /v1/security-incidents`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/secops/confirm-case",
          label: "`POST /v1/security-incidents/{id}/confirm`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/secops/resolve-case",
          label: "`POST /v1/security-incidents/{id}/resolve`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "containment",
      link: {
        type: "doc",
        id: "api/secops/serv-8-secops",
      },
      items: [
        {
          type: "doc",
          id: "api/secops/approve-containment",
          label: "`POST /v1/containment/{id}/approve`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/secops/list-revocations",
          label: "`GET /v1/revocations`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/secops/propose-containment",
          label: "`POST /v1/security-incidents/{id}/containment`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "internal",
      link: {
        type: "doc",
        id: "api/secops/serv-8-secops",
      },
      items: [
        {
          type: "doc",
          id: "api/secops/apply-containment",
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
          id: "api/secops/render-page",
          label: "`GET /v1/admin/ui/{page}`",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
