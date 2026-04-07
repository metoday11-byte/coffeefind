export interface Bean {
  id: string;
  name: string;
  origin: string;
  roastLevel: 'Light' | 'Medium' | 'Dark';
  acidity: number; // 1-5
  body: number; // 1-5
  flavorNotes: string[];
  price: number;
  image: string;
  description: string;
  brewingGuide: {
    step: number;
    title: string;
    description: string;
  }[];
}

export interface CartItem extends Bean {
  quantity: number;
}

export interface QuizResult {
  acidity: number;
  body: number;
  roast: string;
}

export interface Order {
  id: string;
  status: 'Processing' | 'Roasting' | 'Shipping' | 'Delivered';
  date: string;
  items: CartItem[];
}
