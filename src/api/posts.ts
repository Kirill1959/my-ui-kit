/** Публичное тестовое API — на экзамене сюда подставляется адрес выданного API */
export const API_URL = 'https://jsonplaceholder.typicode.com';

export type Post = {
  id: number;
  userId: number;
  title: string;
  body: string;
};
