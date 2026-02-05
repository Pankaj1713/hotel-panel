import React from "react";
import { APP_PREFIX_PATH } from "constants/route.constant";
import { ADMIN, USER } from "constants/roles.constant";

const menuRoute = [
  {
    key: "routes.salesDashboard",
    path: `${APP_PREFIX_PATH}/dashboard`,
    component: React.lazy(() => import("views/dashboard")),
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
  {
    key: "routes.users",
    path: `${APP_PREFIX_PATH}/users/:id`,
    component: React.lazy(() => import("views/hostDetails")),
    authority: [ADMIN, USER],
    show: () => true,
  },
  {
    key: "routes.properties",
    path: `${APP_PREFIX_PATH}/properties`,
    component: React.lazy(() => import("views/properties")),
    authority: [ADMIN, USER],
    show: () => true,
  },
  {
    key: "routes.properties",
    path: `${APP_PREFIX_PATH}/properties/:id`,
    component: React.lazy(() => import("views/propertyDetails")),
    authority: [ADMIN, USER],
    show: () => true,
  },
];

export default menuRoute;
