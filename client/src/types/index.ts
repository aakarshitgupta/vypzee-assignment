export type User = {
  id: string;
  email: string;
};

export type Item = {
  _id: string;
  name: string;
  quantity: number;
  category?: string;
  completed: boolean;
  createdAt: string;
  updatedAt?: string;
};

export type ItemInput = {
  name: string;
  quantity?: number;
  category?: string;
  completed?: boolean;
};




