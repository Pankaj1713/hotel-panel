import React from "react";
import { APP_PREFIX_PATH } from "constants/route.constant";
import { ADMIN, USER } from "constants/roles.constant";
import hasPermisson, { ACCESS, MODULE } from "utils/hasPermission";

const menuRoute = [
  {
    key: "routes.salesDashboard",
    path: `${APP_PREFIX_PATH}/dashboard`,
    component: React.lazy(() => import("views/salesDashboard")),
    authority: [ADMIN, USER],
    show: () => true,
  },
  {
    key: "routes.users",
    path: `${APP_PREFIX_PATH}/users`,
    component: React.lazy(() => import("views/users")),
    authority: [ADMIN, USER],
    show: () => true,
  },
  // {
  //   key: "routes.activity",
  //   path: `${APP_PREFIX_PATH}/activity`,
  //   component: React.lazy(() => import("views/userActivity")),
  //   authority: [ADMIN, USER],
  //   show: () => true,
  // },
  {
    key: "routes.category",
    path: `${APP_PREFIX_PATH}/category`,
    component: React.lazy(() => import("views/category")),
    authority: [ADMIN, USER],
    show: () => true,
  },
  {
    key: "routes.movies",
    path: `${APP_PREFIX_PATH}/movies`,
    component: React.lazy(() => import("views/movies")),
    authority: [ADMIN, USER],
    show: () => true,
  },
];

export default menuRoute;
