import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string, fallbackSeed: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  return image ? { url: image.imageUrl, hint: image.imageHint } : { url: `https://picsum.photos/seed/${fallbackSeed}/64/64`, hint: 'placeholder' };
};

export type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
  status: 'In Stock' | 'Out of Stock' | 'Low Stock';
  image: { url: string; hint: string };
};

export const products: Product[] = [
  { id: 'PROD001', name: 'Premium Wireless Headphones', price: 199.99, stock: 50, status: 'In Stock', image: findImage('product1-image', 'p1') },
  { id: 'PROD002', name: 'Smart Fitness Tracker', price: 89.99, stock: 120, status: 'In Stock', image: findImage('product2-image', 'p2') },
  { id: 'PROD003', name: '4K Ultra HD Monitor', price: 499.99, stock: 5, status: 'Low Stock', image: findImage('product3-image', 'p3') },
  { id: 'PROD004', name: 'Ergonomic Office Chair', price: 250.00, stock: 0, status: 'Out of Stock', image: findImage('product4-image', 'p4') },
  { id: 'PROD005', name: 'Mechanical Gaming Keyboard', price: 129.99, stock: 30, status: 'In Stock', image: findImage('product5-image', 'p5') },
];

export type OrderProduct = Product & { quantity: number };

export type Order = {
  id: string;
  customer: {
    name: string;
    email: string;
  };
  date: string;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Canceled';
  total: number;
  products: OrderProduct[];
};

export const orders: Order[] = [
  { 
    id: 'ORD001', 
    customer: { name: 'John Doe', email: 'john.doe@example.com' }, 
    date: '2023-10-26', 
    status: 'Delivered', 
    total: 289.98,
    products: [
      { ...products[0], quantity: 1 },
      { ...products[1], quantity: 1 }
    ]
  },
  { 
    id: 'ORD002', 
    customer: { name: 'Jane Smith', email: 'jane.smith@example.com' }, 
    date: '2023-10-25', 
    status: 'Shipped', 
    total: 199.99,
    products: [
      { ...products[0], quantity: 1 }
    ]
  },
  { 
    id: 'ORD003', 
    customer: { name: 'Bob Johnson', email: 'bob.johnson@example.com' }, 
    date: '2023-10-24', 
    status: 'Pending', 
    total: 89.99,
    products: [
      { ...products[1], quantity: 1 }
    ]
  },
  { 
    id: 'ORD004', 
    customer: { name: 'Alice Williams', email: 'alice.williams@example.com' }, 
    date: '2023-10-23', 
    status: 'Canceled', 
    total: 250.00,
    products: [
       { ...products[3], quantity: 1 }
    ]
  },
  { 
    id: 'ORD005', 
    customer: { name: 'Charlie Brown', email: 'charlie.brown@example.com' }, 
    date: '2023-10-22', 
    status: 'Delivered', 
    total: 629.98,
    products: [
      { ...products[2], quantity: 1 },
      { ...products[4], quantity: 1 }
    ]
  },
];


export type User = {
  id: string;
  name: string;
  email: string;
  role: 'Administrator' | 'Editor' | 'Viewer';
  lastLogin: string;
};

export const users: User[] = [
  { id: 'USR001', name: 'Admin User', email: 'admin@example.com', role: 'Administrator', lastLogin: '2023-10-26 10:00 AM' },
  { id: 'USR002', name: 'Editor User', email: 'editor@example.com', role: 'Editor', lastLogin: '2023-10-26 09:30 AM' },
  { id: 'USR003', name: 'Viewer User', email: 'viewer@example.com', role: 'Viewer', lastLogin: '2023-10-25 02:15 PM' },
  { id: 'USR004', name: 'Jane Doe', email: 'jane.doe@example.com', role: 'Editor', lastLogin: '2023-10-24 11:00 AM' },
  { id: 'USR005', name: 'Sam Wilson', email: 'sam.wilson@example.com', role: 'Viewer', lastLogin: '2023-10-26 11:45 AM' },
];

export type RecentSale = {
  name: string;
  email: string;
  amount: string;
}

export const recentSales: RecentSale[] = [
  { name: 'Olivia Martin', email: 'olivia.martin@email.com', amount: '+₹1,999.00' },
  { name: 'Jackson Lee', email: 'jackson.lee@email.com', amount: '+₹39.00' },
  { name: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', amount: '+₹299.00' },
  { name: 'William Kim', email: 'will@email.com', amount: '+₹99.00' },
  { name: 'Sofia Davis', email: 'sofia.davis@email.com', amount: '+₹39.00' },
];
