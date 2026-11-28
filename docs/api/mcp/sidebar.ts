import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "health",
      link: {
        type: "doc",
        id: "api/mcp/serv-8-mcp",
      },
      items: [
        {
          type: "doc",
          id: "api/mcp/health",
          label: "`GET /v1/health`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "tools",
      link: {
        type: "doc",
        id: "api/mcp/serv-8-mcp",
      },
      items: [
        {
          type: "doc",
          id: "api/mcp/mcp",
          label: "`POST /mcp`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/mcp/list-tools",
          label: "`GET /v1/tools`",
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
          id: "api/mcp/render-page",
          label: "`GET /v1/admin/ui/{page}`",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
