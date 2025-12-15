import type { Item, ItemInput, User } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function request<T>(path: string, options: RequestInit = {}, token?: string): Promise<T> {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message = body.message || 'Request failed';
    throw new Error(message);
  }

  if (res.status === 204) {
    return {} as T;
  }

  return res.json();
}

export const authService = {
  signup: (email: string, password: string) =>
    request<{ token: string; user: User }>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  login: (email: string, password: string) =>
    request<{ token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
};

export const itemService = {
  getItems: (token: string) => request<Item[]>('/items', { method: 'GET' }, token),
  createItem: (data: ItemInput, token: string) =>
    request<Item>('/items', { method: 'POST', body: JSON.stringify(data) }, token),
  updateItem: (id: string, data: Partial<Item>, token: string) =>
    request<Item>(`/items/${id}`, { method: 'PUT', body: JSON.stringify(data) }, token),
  deleteItem: (id: string, token: string) =>
    request<{ message: string }>(`/items/${id}`, { method: 'DELETE' }, token),
};



