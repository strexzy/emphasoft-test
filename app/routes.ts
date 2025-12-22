import {
  index,
  layout,
  type RouteConfig,
  route,
} from "@react-router/dev/routes";

export default [
  layout("routes/users/user-layout.tsx", [
    index("routes/users/user-home.tsx"),
    route("user-list", "routes/users/user-list.tsx"),
    route("user-edit", "routes/users/user-edit.tsx"),
    route("user-create", "routes/users/user-create.tsx"),
  ]),
  layout("routes/auth/auth-layout.tsx", [
    route("login", "routes/auth/auth-login.tsx"),
  ]),
] satisfies RouteConfig;
