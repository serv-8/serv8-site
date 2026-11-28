import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "category",
      label: "health",
      link: {
        type: "doc",
        id: "api/problem/serv-8-problem",
      },
      items: [
        {
          type: "doc",
          id: "api/problem/health",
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
        id: "api/problem/serv-8-problem",
      },
      items: [
        {
          type: "doc",
          id: "api/problem/operational-status",
          label: "`GET /v1/internal/status`",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "problems",
      link: {
        type: "doc",
        id: "api/problem/serv-8-problem",
      },
      items: [
        {
          type: "doc",
          id: "api/problem/list-problems",
          label: "`GET /v1/problems`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/problem/confirm-problem",
          label: "`POST /v1/problems/{id}/confirm`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "reembed",
      link: {
        type: "doc",
        id: "api/problem/serv-8-problem",
      },
      items: [
        {
          type: "doc",
          id: "api/problem/reembed-progress",
          label: "`GET /v1/internal/reembed`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/problem/start-reembed",
          label: "`POST /v1/internal/reembed`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/problem/advance-reembed",
          label: "`POST /v1/internal/reembed/advance`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "kedb",
      link: {
        type: "doc",
        id: "api/problem/serv-8-problem",
      },
      items: [
        {
          type: "doc",
          id: "api/problem/draft-known-error",
          label: "`POST /v1/known-errors`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/problem/lookup-known-error",
          label: "`POST /v1/known-errors/lookup`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/problem/match-known-error",
          label: "`POST /v1/known-errors/match`",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/problem/publish-known-error",
          label: "`POST /v1/known-errors/{id}/publish`",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "clusters",
      link: {
        type: "doc",
        id: "api/problem/serv-8-problem",
      },
      items: [
        {
          type: "doc",
          id: "api/problem/list-clusters",
          label: "`GET /v1/clusters`",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/problem/promote-cluster",
          label: "`POST /v1/clusters/{id}/promote`",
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
          id: "api/problem/render-page",
          label: "`GET /v1/admin/ui/{page}`",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
