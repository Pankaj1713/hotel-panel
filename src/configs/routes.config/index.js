import appsRoute from "./appsRoute";
import authRoute from "./authRoute";
import menuRoute from "./menuRoute";

export const publicRoutes = [...authRoute];

export const protectedRoutes = [...appsRoute, , ...menuRoute];
