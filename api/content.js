import { getContent, saveContent } from "../server/handlers.js";

export const GET = () => getContent();
export const PUT = (request) => saveContent(request);
