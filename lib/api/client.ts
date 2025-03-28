import { LoginRequest, RegisterRequest, ApiResponse, User, Product, Category, CartItem, Order } from './types';

const API_URL = 'https://api.optomall.uz/api';

class ApiClient {
  private token: string | null = null;

  constructor() {
    // Initialize token from storage if available
    // this.token = localStorage.getItem('token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        ...headers,
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  }

  // Auth Endpoints
  async login(credentials: LoginRequest): Promise<ApiResponse<{ token: string; user: User }>> {
    const response = await this.request<{ token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    this.token = response.data.token;
    return response;
  }

  async register(userData: RegisterRequest): Promise<ApiResponse<User>> {
    return this.request<User>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async logout(): Promise<void> {
    await this.request('/auth/logout', {
      method: 'POST',
    });
    this.token = null;
  }

  // Product Endpoints
  async getProducts(page = 1): Promise<ApiResponse<Product[]>> {
    return this.request<Product[]>(`/products?page=${page}`);
  }

  async searchProducts(query: string): Promise<ApiResponse<Product[]>> {
    return this.request<Product[]>(`/products/search?query=${encodeURIComponent(query)}`);
  }

  async getProduct(id: number): Promise<ApiResponse<Product>> {
    return this.request<Product>(`/products/${id}`);
  }

  // Category Endpoints
  async getCategories(): Promise<ApiResponse<Category[]>> {
    return this.request<Category[]>('/categories');
  }

  async getCategory(id: number): Promise<ApiResponse<Category>> {
    return this.request<Category>(`/categories/${id}`);
  }

  // Cart Endpoints
  async getCart(): Promise<ApiResponse<CartItem[]>> {
    return this.request<CartItem[]>('/cart');
  }

  async addToCart(productId: number, quantity: number): Promise<ApiResponse<CartItem>> {
    return this.request<CartItem>('/cart', {
      method: 'POST',
      body: JSON.stringify({ product_id: productId, quantity }),
    });
  }

  async updateCartItem(itemId: number, quantity: number): Promise<ApiResponse<CartItem>> {
    return this.request<CartItem>(`/cart/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  }

  async removeFromCart(itemId: number): Promise<ApiResponse<void>> {
    return this.request<void>(`/cart/${itemId}`, {
      method: 'DELETE',
    });
  }

  // Order Endpoints
  async getOrders(): Promise<ApiResponse<Order[]>> {
    return this.request<Order[]>('/orders');
  }

  async getOrder(id: number): Promise<ApiResponse<Order>> {
    return this.request<Order>(`/orders/${id}`);
  }

  async createOrder(): Promise<ApiResponse<Order>> {
    return this.request<Order>('/orders', {
      method: 'POST',
    });
  }
}

export const api = new ApiClient();