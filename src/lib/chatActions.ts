import { getTokenFromClient } from "./authActionsClient";
import authOptions from "./authOptions";
import { sendRequest } from "./utils";

/* used by client components */
async function sendChatMessageAction(message: string) {
  const token = await getTokenFromClient();
  return sendRequest<{ message: string }>(
    "/api/chats/general",
    authOptions(token, "POST", { message }),
  );
}

export { sendChatMessageAction };
