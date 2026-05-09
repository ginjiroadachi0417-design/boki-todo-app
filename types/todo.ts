export type Priority = 'high' | 'medium' | 'low';
export type Category = 'video' | 'textbook' | 'exercise' | 'exam';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  deadline: string | null;
  createdAt: string;
}
