export interface TireProduct {
  id: string;
  title: string;
  size: string;
  price: number;
  category: 'sedan' | 'truck' | 'commercial';
  condition: string;
  imageUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface FilterState {
  category: 'all' | 'sedan' | 'truck' | 'commercial';
}