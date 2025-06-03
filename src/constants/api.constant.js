export const TOKEN_TYPE = "Bearer ";
export const REQUEST_HEADER_AUTH_KEY = "token";

export const GET_CATEGORIES_TYPE = {
  AMENITIES: 1,
  ADD_ONS: 2,
  ACTIVITES: 3,
  TAXATION: 4,
  TAGS: 5,
  CONTACT: 6,
};

export const BLOCK_STATUS_ENUMS = {
  category: 0,
  service: 1,
  banner: 2,
  user: 3,
  package: 4,
  employee: 5,
  discount: 6,
  taxation: 7,
  refundRule: 8,
};

export const APIS = {
  GET_DASHBOARD_DETAILS: "/admin/dashboard",
  USERS: "/admin/emails",
  CHANGE_PASSWORD: "/admin/chnagePassword",
  RESTAURANTS_LIST: "/admin/users",
  SUBSCRIPTIONS: "admin/subscriptions",
  BLOCK: "/admin/userAction",
  DELETE_USER: "/admin/deleteUser",
};
