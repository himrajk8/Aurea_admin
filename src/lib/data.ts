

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
    customer: { name: 'Ravi Kumar', email: 'ravi.kumar@example.com' }, 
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
    customer: { name: 'Sunita Sharma', email: 'sunita.sharma@example.com' }, 
    date: '2023-10-25', 
    status: 'Shipped', 
    total: 199.99,
    products: [
      { ...products[0], quantity: 1 }
    ]
  },
  { 
    id: 'ORD003', 
    customer: { name: 'Arjun Singh', email: 'arjun.singh@example.com' }, 
    date: '2023-10-24', 
    status: 'Pending', 
    total: 89.99,
    products: [
      { ...products[1], quantity: 1 }
    ]
  },
  { 
    id: 'ORD004', 
    customer: { name: 'Priya Patel', email: 'priya.patel@example.com' }, 
    date: '2023-10-23', 
    status: 'Canceled', 
    total: 250.00,
    products: [
       { ...products[3], quantity: 1 }
    ]
  },
  { 
    id: 'ORD005', 
    customer: { name: 'Vijay Gupta', email: 'vijay.gupta@example.com' }, 
    date: '2023-10-22', 
    status: 'Delivered', 
    total: 629.98,
    products: [
      { ...products[2], quantity: 1 },
      { ...products[4], quantity: 1 }
    ]
  },
  { 
    id: 'ORD006', 
    customer: { name: 'Anjali Desai', email: 'anjali.desai@example.com' }, 
    date: '2023-07-15', 
    status: 'Delivered', 
    total: 199.99,
    products: [
      { ...products[0], quantity: 1 }
    ]
  },
  { 
    id: 'ORD007', 
    customer: { name: 'Sanjay Verma', email: 'sanjay.verma@example.com' }, 
    date: '2023-07-20', 
    status: 'Delivered', 
    total: 339.98,
    products: [
      { ...products[0], quantity: 1 },
      { ...products[4], quantity: 1 }
    ]
  },
  { 
    id: 'ORD008', 
    customer: { name: 'Pooja Reddy', email: 'pooja.reddy@example.com' }, 
    date: '2023-08-05', 
    status: 'Shipped', 
    total: 89.99,
    products: [
      { ...products[1], quantity: 1 }
    ]
  },
  { 
    id: 'ORD009', 
    customer: { name: 'Rajesh Nair', email: 'rajesh.nair@example.com' }, 
    date: '2023-08-12', 
    status: 'Delivered', 
    total: 499.99,
    products: [
      { ...products[2], quantity: 1 }
    ]
  },
  { 
    id: 'ORD010', 
    customer: { name: 'Deepika Joshi', email: 'deepika.joshi@example.com' }, 
    date: '2023-09-01', 
    status: 'Delivered', 
    total: 129.99,
    products: [
      { ...products[4], quantity: 1 }
    ]
  },
  { 
    id: 'ORD011', 
    customer: { name: 'Amit Kumar', email: 'amit.kumar@example.com' }, 
    date: '2023-09-18', 
    status: 'Shipped', 
    total: 289.98,
    products: [
      { ...products[0], quantity: 1 },
      { ...products[1], quantity: 1 }
    ]
  },
  { 
    id: 'ORD012', 
    customer: { name: 'Nisha Agarwal', email: 'nisha.agarwal@example.com' }, 
    date: '2023-11-05', 
    status: 'Pending', 
    total: 199.99,
    products: [
      { ...products[0], quantity: 1 }
    ]
  },
  { 
    id: 'ORD013', 
    customer: { name: 'Vikram Singh', email: 'vikram.singh@example.com' }, 
    date: '2023-11-20', 
    status: 'Delivered', 
    total: 589.98,
    products: [
      { ...products[2], quantity: 1 },
      { ...products[1], quantity: 1 }
    ]
  },
  { 
    id: 'ORD014', 
    customer: { name: 'Geeta Rao', email: 'geeta.rao@example.com' }, 
    date: '2023-12-10', 
    status: 'Shipped', 
    total: 89.99,
    products: [
      { ...products[1], quantity: 1 }
    ]
  },
  { 
    id: 'ORD015', 
    customer: { name: 'Manish Choudhary', email: 'manish.c@example.com' }, 
    date: '2023-12-25', 
    status: 'Pending', 
    total: 329.98,
    products: [
      { ...products[0], quantity: 1 },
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
  { id: 'USR001', name: 'Aditya Sharma', email: 'aditya.sharma@example.com', role: 'Administrator', lastLogin: '2023-10-26 10:00 AM' },
  { id: 'USR002', name: 'Meera Iyer', email: 'meera.iyer@example.com', role: 'Editor', lastLogin: '2023-10-26 09:30 AM' },
  { id: 'USR003', name: 'Karan Malhotra', email: 'karan.malhotra@example.com', role: 'Viewer', lastLogin: '2023-10-25 02:15 PM' },
  { id: 'USR004', name: 'Sunita Sharma', email: 'sunita.sharma@example.com', role: 'Editor', lastLogin: '2023-10-24 11:00 AM' },
  { id: 'USR005', name: 'Rohan Mehta', email: 'rohan.mehta@example.com', role: 'Viewer', lastLogin: '2023-10-26 11:45 AM' },
];

export type RecentSale = Order;
