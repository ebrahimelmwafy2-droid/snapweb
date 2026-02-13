import { Message } from "../models/message.model";
import { updateMessage } from "../repositories/message.repository";

export const markMessageAsRead = async (message: Message) => {
  if (message.read || !message.expiresAfterRead) return;

  const now = Date.now();

  message.read = true;
  message.readAt = now;
  message.expiresAt = now + 5000; // 5 seconds

  await updateMessage(message.id, message);
};
