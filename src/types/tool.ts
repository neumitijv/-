export type AppView = 'catalog' | 'runner';

export interface ToolCategory {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  order: number;
}

export interface ToolItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  categoryId: string;
  topicLabel: string;
  htmlSrc?: string;
  htmlContent?: string;
  updatedAt: string;
}
