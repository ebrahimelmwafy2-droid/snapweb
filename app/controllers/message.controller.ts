import { Request, Response } from "express";
import { markMessageAsRead } from "../services/message.services";
import { getMessageById } from "../repositories/message.repository";

// نوع الـ params (عشان نحل مشكلة string | string[])
type ReadMessageParams = {
  id: string;
};

export const readMessageController = async (
  req: Request<ReadMessageParams>,
  res: Response
) => {
  try {
    const { id } = req.params;

    // جلب الرسالة من الـ DB / mock
    const message = await getMessageById(id);

    if (!message) {
      return res.status(404).json({
        success: false,
        error: "Message not found",
      });
    }

    // تعليم الرسالة كمقروءة + بدء auto-delete
    await markMessageAsRead(message);

    return res.json({
      success: true,
    });
  } catch (error) {
    console.error("readMessageController error:", error);

    return res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
};
