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
        key: "apps.users",
        path: `${APP_PREFIX_PATH}/users`,
        title: "User Management",
        icon: "users",
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [ADMIN, USER],
        isVisible: () => true,
        subMenu: [],
      },
      {
        key: "apps.properties",
        path: `${APP_PREFIX_PATH}/properties`,
        title: "Property Management",
        icon: "users",
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [ADMIN, USER],
        isVisible: () => true,
        subMenu: [],
      },
    ],
  },
];

export default menuNavigationConfig;
