
'use client'

import React, { createContext, useState, useContext, ReactNode, Dispatch, SetStateAction } from 'react';
import { products as initialProducts, orders as initialOrders, users as initialUsers, Product, Order, User } from '@/lib/data';

interface DataContextType {
  products: Product[];
  setProducts: Dispatch<SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: Dispatch<SetStateAction<Order[]>>;
  users: User[];
  setUsers: Dispatch<SetStateAction<User[]>>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [users, setUsers] = useState<User[]>(initialUsers);

  return (
    <DataContext.Provider value={{ products, setProducts, orders, setOrders, users, setUsers }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
