import { serveImage } from "../server/handlers.js";

export const GET = (request) => serveImage(request);
