import { Product } from './types';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    sellerId: 'u1',
    sellerName: 'Artisan Studio',
    title: 'Handcrafted Ceramic Mug',
    description: 'Minimalist stoneware mug glazed in matte slate blue.',
    price: 28.00,
    category: 'Home & Living',
    imageUrl: '/placeholder-mug.jpg',
    inStock: true,
  },
  {
    id: '2',
    sellerId: 'u2',
    sellerName: 'Timber & Thread',
    title: 'Walnut Desk Organizer',
    description: 'Solid American walnut tray for everyday workspace essentials.',
    price: 45.00,
    category: 'Workspace',
    imageUrl: '/placeholder-desk.jpg',
    inStock: true,
  },
  {
    id: '3',
    sellerId: 'u1',
    sellerName: 'Artisan Studio',
    title: 'Linen Pour-Over Coffee Filter',
    description: 'Reusable organic hemp and linen filter for pour-over brewers.',
    price: 16.50,
    category: 'Kitchen',
    imageUrl: '/placeholder-filter.jpg',
    inStock: true,
  },
];

// Replace with your PostgreSQL users query once your users table is connected.
// Example bcrypt hash below is for development/testing only ("password123").
const MOCK_USERS: AuthUser[] = [
  {
    id: 'u1',
    name: 'Artisan Studio',
    email: 'maker@example.com',
    passwordHash:
      '$2b$10$CwTycUXWue0N6NicStjJ.O3V3m4J6yK8n7gR6wN8oZ2sQ1lP4xK2e',
  },
];

export async function getUserByEmail(email: string): Promise<AuthUser | null> {
  const normalized = email.trim().toLowerCase();
  return MOCK_USERS.find((u) => u.email.toLowerCase() === normalized) ?? null;
}

export async function getProducts(query?: string, category?: string): Promise<Product[]> {
  try {
    // Replace with your PostgreSQL query when DATABASE_URL / POSTGRES_URL is configured:
    // const { rows } = await sql<Product>`SELECT * FROM products ...`;
    let results = [...MOCK_PRODUCTS];

    if (query) {
      const q = query.toLowerCase();
      results = results.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (category && category !== 'all') {
      results = results.filter((p) => p.category === category);
    }

    return results;
  } catch (error) {
    console.warn('Database unavailable, serving fallback products:', error);
    return MOCK_PRODUCTS;
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find((p) => p.id === id) ?? null;
}