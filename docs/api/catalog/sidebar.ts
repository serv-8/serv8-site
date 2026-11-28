import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "health",
      link: {
        type: "doc",
        id: "api/catalog/serv-8-catalog",
      },
      items: [
        {
          type: "doc",
          id: "api/catalog/health",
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
        id: "api/catalog/serv-8-catalog",
      },
      items: [
        {
          type: "doc",
          id: "api/catalog/operational-status",
          label: "`GET /v1/internal/status`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "definitions",
      link: {
        type: "doc",
        id: "api/catalog/serv-8-catalog",
      },
      items: [
        {
          type: "doc",
          id: "api/catalog/export-definitions",
          label: "`GET /v1/definitions/export`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/catalog/import-definitions",
          label: "`POST /v1/definitions/import`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "items",
      link: {
        type: "doc",
        id: "api/catalog/serv-8-catalog",
      },
      items: [
        {
          type: "doc",
          id: "api/catalog/list-items",
          label: "`GET /v1/items`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/catalog/create-item",
          label: "`POST /v1/items`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/catalog/advance-lifecycle",
          label: "`POST /v1/items/{id}/lifecycle`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/catalog/retire-item",
          label: "`POST /v1/items/{id}/retire`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/catalog/get-workflow",
          label: "`GET /v1/items/{id}/workflow`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/catalog/put-workflow",
          label: "`PUT /v1/items/{id}/workflow`",
          className: "api-method put",
        },
      ],
    },
    {
      type: "category",
      label: "commitments",
      link: {
        type: "doc",
        id: "api/catalog/serv-8-catalog",
      },
      items: [
        {
          type: "doc",
          id: "api/catalog/list-contracts",
          label: "`GET /v1/items/{id}/contracts`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/catalog/create-commitment",
          label: "`POST /v1/items/{id}/contracts`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/catalog/list-targets",
          label: "`GET /v1/service-levels/{id}/targets`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/catalog/replace-targets",
          label: "`PUT /v1/service-levels/{id}/targets`",
          className: "api-method put",
        },
      ],
    },
    {
      type: "category",
      label: "escalation",
      link: {
        type: "doc",
        id: "api/catalog/serv-8-catalog",
      },
      items: [
        {
          type: "doc",
          id: "api/catalog/replace-levels",
          label: "`PUT /v1/service-levels/{id}/levels`",
          className: "api-method put",
        },
      ],
    },
    {
      type: "category",
      label: "calendars",
      link: {
        type: "doc",
        id: "api/catalog/serv-8-catalog",
      },
      items: [
        {
          type: "doc",
          id: "api/catalog/ical-sync",
          label: "`POST /v1/calendars/{id}/ical-sync`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/catalog/commitment-calendar",
          label: "`GET /v1/service-levels/{id}/calendar`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "evaluation",
      link: {
        type: "doc",
        id: "api/catalog/serv-8-catalog",
      },
      items: [
        {
          type: "doc",
          id: "api/catalog/deadline",
          label: "`GET /v1/deadline`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/catalog/escalation-plan",
          label: "`POST /v1/escalation-plan`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/catalog/resolve-commitment",
          label: "`POST /v1/resolve-commitment`",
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
          id: "api/catalog/render-page",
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
          id: "api/catalog/validate-composition",
          label: "`POST /v1/validate/composition`",
          className: "api-method post",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
