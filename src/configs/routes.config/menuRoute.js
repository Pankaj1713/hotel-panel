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
    key: "routes.subscriptions",
    path: `${APP_PREFIX_PATH}/subscriptions`,
    component: React.lazy(() => import("views/subscriptions")),
    authority: [ADMIN, USER],
    show: () => true,
  },
];

export default menuRoute;
