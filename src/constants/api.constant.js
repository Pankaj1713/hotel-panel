export const TOKEN_TYPE = "Bearer ";
export const REQUEST_HEADER_AUTH_KEY = "token";
export const REFERAL = "Referer";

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
  UPLOAD_CATEGORY: "/admin/category",
  EDIT_CATEGORY: "/admin/editCategory",
  CATEGORY: "/admin/categoryList",
  BLOCK: "/admin/enableDisableUser",
  DELETE_USER: "/admin/deleteUser",
  UPLOADS: "/admin/uploads",
  GET_USER_CSV_LIST: "/admin/usersCsvList",
  UPLOAD_STATUS: "/admin/uploadApproveReject",
  UPLOAD_CSV: "/admin/uploadCsv",
  UPLOAD_USER_CSV: "/admin/uploadUsersCsv",
  GET_MOVIE: "/admin/getMovie",
  UPDATE_UPLOADS: "/admin/updateUpload",
  SET_RATING: "/admin/setRating",
  BLOCK_MOVIE: "/admin/activeInactiveMovie",
  SUBSCRIPTIONS: "/admin/subscriptionList",
  EDIT_SUBSCRIPTION: "/admin/editSubscription",
  EMAIL_NOTIFICATION: "/admin/sendEmail",
  SEND_NOTIFICATION: "/admin/notification",
  PAYOUT: "/admin/payouts",
  USERS_BANK_ACCOUNT: "/admin/usersBankAccount",
  GET_REVENUE: "/admin/revenue",
  SET_ADVERTISE_AMOUNT: "/admin/setAdAmount",
  ACCEPT_USER_CSV: "/admin/approvedUsers",
};
