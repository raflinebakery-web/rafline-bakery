import { getSession, login, logout } from "../server/handlers.js";

export const GET = (request) => getSession(request);
export const POST = (request) => login(request);
export const DELETE = () => logout();
