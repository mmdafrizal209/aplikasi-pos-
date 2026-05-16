"use server";

import db from './db';
import { revalidatePath } from 'next/cache';

export async function getProducts() {
  try {
    const products = db.prepare('SELECT * FROM products').all();
    return products;
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return [];
  }
}

export async function createTransaction(data: {
  type: 'sale' | 'purchase';
  total_amount: number;
  items: { product_id: number; quantity: number; price: number }[];
}) {
  const transaction = db.transaction(() => {
    const info = db.prepare('INSERT INTO transactions (type, total_amount) VALUES (?, ?)').run(data.type, data.total_amount);
    const transactionId = info.lastInsertRowid;

    const insertItem = db.prepare('INSERT INTO transaction_items (transaction_id, product_id, quantity, price) VALUES (?, ?, ?, ?)');
    const updateStock = db.prepare('UPDATE products SET stock = stock - ? WHERE id = ?');
    const addStock = db.prepare('UPDATE products SET stock = stock + ? WHERE id = ?');

    for (const item of data.items) {
      insertItem.run(transactionId, item.product_id, item.quantity, item.price);
      if (data.type === 'sale') {
        updateStock.run(item.quantity, item.product_id);
      } else {
        addStock.run(item.quantity, item.product_id);
      }
    }
    return transactionId;
  });

  try {
    const result = transaction();
    revalidatePath('/dashboard/pos');
    revalidatePath('/dashboard/history');
    revalidatePath('/dashboard/purchases');
    return { success: true, id: result };
  } catch (error) {
    console.error('Transaction failed:', error);
    return { success: false, error: 'Transaction failed' };
  }
}

export async function getTransactions() {
  try {
    const transactions = db.prepare(`
      SELECT t.*, COUNT(ti.id) as items_count 
      FROM transactions t 
      LEFT JOIN transaction_items ti ON t.id = ti.transaction_id 
      GROUP BY t.id 
      ORDER BY t.created_at DESC
    `).all();
    return transactions;
  } catch (error) {
    console.error('Failed to fetch transactions:', error);
    return [];
  }
}

export async function updateProductStock(id: number, delta: number) {
  try {
    db.prepare('UPDATE products SET stock = stock + ? WHERE id = ?').run(delta, id);
    revalidatePath('/dashboard/purchases');
    return { success: true };
  } catch (error) {
    console.error('Failed to update stock:', error);
    return { success: false };
  }
}

export async function getDashboardStats() {
  try {
    console.log('Fetching dashboard stats...');
    const totalSales = db.prepare('SELECT SUM(total_amount) as total FROM transactions WHERE type = "sale"').get() as { total: number | null };
    const ordersCount = db.prepare('SELECT COUNT(*) as count FROM transactions WHERE type = "sale"').get() as { count: number };
    const productsCount = db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number };
    const recentTransactions = db.prepare(`
      SELECT t.*, (SELECT COUNT(*) FROM transaction_items ti WHERE ti.transaction_id = t.id) as items_count 
      FROM transactions t 
      WHERE t.type = "sale"
      ORDER BY t.created_at DESC 
      LIMIT 5
    `).all();

    console.log('Stats fetched successfully');
    return {
      totalSales: totalSales?.total || 0,
      ordersCount: ordersCount?.count || 0,
      productsCount: productsCount?.count || 0,
      recentTransactions: recentTransactions || []
    };
  } catch (error) {
    console.error('Failed to fetch dashboard stats:', error);
    return {
      totalSales: 0,
      ordersCount: 0,
      productsCount: 0,
      recentTransactions: []
    };
  }
}
