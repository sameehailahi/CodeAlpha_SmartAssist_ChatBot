export type MessageRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
}

export type MenuCategory = 'coffee' | 'cold_drinks' | 'tea' | 'snacks' | 'desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  categoryLabel: string;
  price: number;
  popular?: boolean;
}

export type GuideTab = 'menu' | 'visit' | 'order';
