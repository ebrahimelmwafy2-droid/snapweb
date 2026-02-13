import { Message } from "../models/message.model";

// Mock data مؤقت
const messages: Message[] = [];

export const getMessageById = async (
  id: string
): Promise<Message | null> => {
  return messages.find((m) => m.id === id) || null;
};

export const updateMessage = async (
  id: string,
  data: Partial<Message>
): Promise<void> => {
  const index = messages.findIndex((m) => m.id === id);

  if (index !== -1) {
    messages[index] = {
      ...messages[index],
      ...data,
    };
  }
};
