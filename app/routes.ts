import {
  type RouteConfig,
  index,
  route,
  layout,
} from "@react-router/dev/routes";

export default [
  layout("routes/users/index.tsx", [
    index("routes/users/user-home.tsx"),
    route("user-list", "routes/users/user-list.tsx"),
    route("user-edit", "routes/users/user-edit.tsx"),
  ]),
  route("auth", "routes/auth/index.tsx"),
] satisfies RouteConfig;
