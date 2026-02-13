export interface Message {
  id: string;
  text: string;
  senderId: string;
  receiverId: string;

  createdAt: number;

  read: boolean;
  readAt?: number;

  expiresAfterRead: boolean;
  expiresAt?: number; // مهم للحذف الحقيقي
}
