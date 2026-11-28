import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "health",
      link: {
        type: "doc",
        id: "api/supplier/serv-8-supplier",
      },
      items: [
        {
          type: "doc",
          id: "api/supplier/health",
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
        id: "api/supplier/serv-8-supplier",
      },
      items: [
        {
          type: "doc",
          id: "api/supplier/operational-status",
          label: "`GET /v1/internal/status`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "suppliers",
      link: {
        type: "doc",
        id: "api/supplier/serv-8-supplier",
      },
      items: [
        {
          type: "doc",
          id: "api/supplier/list-suppliers",
          label: "`GET /v1/suppliers`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/supplier/create-supplier",
          label: "`POST /v1/suppliers`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/supplier/create-contract",
          label: "`POST /v1/suppliers/{id}/contracts`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "vendor",
      link: {
        type: "doc",
        id: "api/supplier/serv-8-supplier",
      },
      items: [
        {
          type: "doc",
          id: "api/supplier/list-vendor-tickets",
          label: "`GET /v1/vendor-tickets`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/supplier/open-vendor-ticket",
          label: "`POST /v1/vendor-tickets`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "customers",
      link: {
        type: "doc",
        id: "api/supplier/serv-8-supplier",
      },
      items: [
        {
          type: "doc",
          id: "api/supplier/put-preference",
          label: "`PUT /v1/customers/{id}/preferences`",
          className: "api-method put",
        },
      ],
    },
    {
      type: "category",
      label: "feedback",
      link: {
        type: "doc",
        id: "api/supplier/serv-8-supplier",
      },
      items: [
        {
          type: "doc",
          id: "api/supplier/list-feedback",
          label: "`GET /v1/feedback`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/supplier/record-feedback",
          label: "`POST /v1/feedback`",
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
          id: "api/supplier/render-page",
          label: "`GET /v1/admin/ui/{page}`",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
