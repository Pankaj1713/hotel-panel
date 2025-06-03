import { APP_PREFIX_PATH } from "constants/route.constant";
import {
  NAV_ITEM_TYPE_ITEM,
  NAV_ITEM_TYPE_TITLE,
  NAV_ITEM_TYPE_COLLAPSE,
} from "constants/navigation.constant";
import { ADMIN, USER } from "constants/roles.constant";

const menuNavigationConfig = [
  {
    key: "menu",
    path: "",
    title: "Menu",
    icon: "guide",
    type: NAV_ITEM_TYPE_TITLE,
    authority: [ADMIN, USER],
    subMenu: [
      {
        key: "routes.dashboard",
        path: `${APP_PREFIX_PATH}/dashboard`,
        title: "Dashboard",
        icon: "home",
        type: NAV_ITEM_TYPE_ITEM,
        authority: [ADMIN, USER],
        isVisible: () => true,
        subMenu: [],
      },

      {
        key: "apps.restaurant",
        path: `${APP_PREFIX_PATH}/restaurant`,
        title: "User Management",
        icon: "restaurant",
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [ADMIN, USER],
        isVisible: () => true,
        subMenu: [
          {
            key: "apps.users",
            path: `${APP_PREFIX_PATH}/users`,
            title: "Users",
            icon: "users",
            type: NAV_ITEM_TYPE_COLLAPSE,
            authority: [ADMIN, USER],
            isVisible: () => true,
            subMenu: [],
          },
        ],
      },
      // {
      //   key: "apps.activity",
      //   path: `${APP_PREFIX_PATH}/activity`,
      //   title: "User Activity",
      //   icon: "activity",
      //   type: NAV_ITEM_TYPE_COLLAPSE,
      //   authority: [ADMIN, USER],
      //   isVisible: () => true,
      //   subMenu: [],
      // },
      {
        key: "apps.subscriptions",
        path: `${APP_PREFIX_PATH}/subscriptions`,
        title: "Subscriptions",
        icon: "subscriptions",
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [ADMIN, USER],
        isVisible: () => true,
        subMenu: [],
      },
    ],
  },
];

export default menuNavigationConfig;
