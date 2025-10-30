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
    key: "routes.category",
    path: `${APP_PREFIX_PATH}/category`,
    component: React.lazy(() => import("views/category")),
    authority: [ADMIN, USER],
    show: () => true,
  },
  {
    key: "routes.subscriptions",
    path: `${APP_PREFIX_PATH}/subscriptions`,
    component: React.lazy(() => import("views/subscriptions")),
    authority: [ADMIN, USER],
    show: () => true,
  },
  {
    key: "routes.payout",
    path: `${APP_PREFIX_PATH}/payout`,
    component: React.lazy(() => import("views/payout")),
    authority: [ADMIN, USER],
    show: () => true,
  },
  {
    key: "routes.movies",
    path: `${APP_PREFIX_PATH}/film`,
    component: React.lazy(() => import("views/movies")),
    authority: [ADMIN, USER],
    show: () => true,
  },
  {
    key: "routes.movies",
    path: `${APP_PREFIX_PATH}/film/:id`,
    component: React.lazy(() => import("views/movies/addEdit")),
    authority: [ADMIN, USER],
    show: () => true,
  },
  // {
  //   key: "routes.csv",
  //   path: `${APP_PREFIX_PATH}/csv`,
  //   component: React.lazy(() => import("views/csv")),
  //   authority: [ADMIN, USER],
  //   show: () => true,
  // },
  {
    key: "routes.csv",
    path: `${APP_PREFIX_PATH}/upload-users`,
    component: React.lazy(() => import("views/uploadUsers")),
    authority: [ADMIN, USER],
    show: () => true,
  },
];

export default menuRoute;
