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
      {
        key: "apps.category",
        path: `${APP_PREFIX_PATH}/category`,
        title: "Category",
        icon: "category",
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [ADMIN, USER],
        isVisible: () => true,
        subMenu: [],
      },
      {
        key: "apps.movies",
        path: `${APP_PREFIX_PATH}/movies`,
        title: "Movies",
        icon: "movies",
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [ADMIN, USER],
        isVisible: () => true,
        subMenu: [],
      },
      {
        key: "apps.csv",
        path: `${APP_PREFIX_PATH}/csv`,
        title: "Csv",
        icon: "forms",
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [ADMIN, USER],
        isVisible: () => true,
        subMenu: [],
      },
    ],
  },
];

export default menuNavigationConfig;
