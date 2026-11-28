import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "health",
      link: {
        type: "doc",
        id: "api/cmdb/serv-8-cmdb",
      },
      items: [
        {
          type: "doc",
          id: "api/cmdb/health",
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
        id: "api/cmdb/serv-8-cmdb",
      },
      items: [
        {
          type: "doc",
          id: "api/cmdb/operational-status",
          label: "`GET /v1/internal/status`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "blast",
      link: {
        type: "doc",
        id: "api/cmdb/serv-8-cmdb",
      },
      items: [
        {
          type: "doc",
          id: "api/cmdb/blast-radius",
          label: "`POST /v1/blast-radius`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "isolation",
      link: {
        type: "doc",
        id: "api/cmdb/serv-8-cmdb",
      },
      items: [
        {
          type: "doc",
          id: "api/cmdb/isolate-ci",
          label: "`POST /v1/cis/{id}/isolate`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/cmdb/release-ci",
          label: "`POST /v1/cis/{id}/release`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "counts",
      link: {
        type: "doc",
        id: "api/cmdb/serv-8-cmdb",
      },
      items: [
        {
          type: "doc",
          id: "api/cmdb/count-live-assets",
          label: "`GET /v1/counts/live-assets`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "cis",
      link: {
        type: "doc",
        id: "api/cmdb/serv-8-cmdb",
      },
      items: [
        {
          type: "doc",
          id: "api/cmdb/list-cis",
          label: "`GET /v1/cis`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/cmdb/create-ci",
          label: "`POST /v1/cis`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/cmdb/retire-ci",
          label: "`POST /v1/cis/{id}/retire`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "edges",
      link: {
        type: "doc",
        id: "api/cmdb/serv-8-cmdb",
      },
      items: [
        {
          type: "doc",
          id: "api/cmdb/create-edge",
          label: "`POST /v1/cis/{id}/edges`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/cmdb/delete-edge",
          label: "`DELETE /v1/cis/{id}/edges/{edge_id}`",
          className: "api-method delete",
        },
        {
          type: "doc",
          id: "api/cmdb/traverse",
          label: "`POST /v1/traverse`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "discovery",
      link: {
        type: "doc",
        id: "api/cmdb/serv-8-cmdb",
      },
      items: [
        {
          type: "doc",
          id: "api/cmdb/start-discovery",
          label: "`POST /v1/discovery/runs`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/cmdb/submit-observations",
          label: "`POST /v1/discovery/runs/{id}/observations`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/cmdb/list-drift",
          label: "`GET /v1/drift`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/cmdb/decide-drift",
          label: "`POST /v1/drift/{id}/decide`",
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
          id: "api/cmdb/render-page",
          label: "`GET /v1/admin/ui/{page}`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "drift",
      items: [
        {
          type: "doc",
          id: "api/cmdb/accept-drift-batch",
          label: "`POST /v1/drift/accept-batch`",
          className: "api-method post",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
