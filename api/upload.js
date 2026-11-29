import { uploadImage } from "../server/handlers.js";

export const POST = (request) => uploadImage(request);
