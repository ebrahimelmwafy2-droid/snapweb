// app/lib/avatar.ts
export const generateAvatar = (seed: string): string => {
  return `https://api.dicebear.com/7.x/adventurer/svg?seed=${seed}`;
};
