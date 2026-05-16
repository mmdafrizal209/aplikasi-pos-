"use client";

import { useState, useEffect } from 'react';
import { Package, Plus, Search, Filter, ArrowUpRight, Loader2 } from 'lucide-react';
import { getProducts, updateProductStock } from '@/lib/actions';

export default function PurchasesPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  async function loadProducts() {
    const data = await getProducts();
    setProducts(data);
    setLoading(false);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const handleRestock = async (id: number) => {
    const amount = prompt('Enter restock quantity:');
    if (amount && !isNaN(parseInt(amount))) {
      const result = await updateProductStock(id, parseInt(amount));
      if (result.success) {
        alert('Stock updated successfully!');
        loadProducts();
      } else {
        alert('Failed to update stock.');
      }
    }
  };

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  
  const lowStockCount = products.filter(p => p.stock < 20).length;
  const totalValue = products.reduce((sum, p) => sum + (p.stock * p.price), 0);

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Purchases & Inventory</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your stock and incoming supply orders.</p>
        </div>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={20} />
          Add New Product
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card">
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Low Stock Items</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.75rem' }}>{lowStockCount}</h3>
            {lowStockCount > 0 && (
              <span style={{ padding: '0.25rem 0.5rem', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '600' }}>Critical</span>
            )}
          </div>
        </div>
        <div className="card">
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Total Inventory Value</p>
          <h3 style={{ fontSize: '1.75rem' }}>Rp {totalValue.toLocaleString()}</h3>
        </div>
        <div className="card">
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Active Products</p>
          <h3 style={{ fontSize: '1.75rem' }}>{products.length}</h3>
        </div>
      </div>

      <div className="card" style={{ padding: '0' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flex: 1 }}>
            <div className="glass" style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)', display: 'flex', gap: '0.5rem', alignItems: 'center', flex: 1, maxWidth: '300px' }}>
              <Search size={18} style={{ color: 'var(--text-secondary)' }} />
              <input 
                type="text" 
                placeholder="Search inventory..." 
                style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none', fontSize: '0.9rem' }} 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              <th style={{ padding: '1rem 1.5rem' }}>ITEM NAME</th>
              <th style={{ padding: '1rem 1.5rem' }}>CATEGORY</th>
              <th style={{ padding: '1rem 1.5rem' }}>STOCK LEVEL</th>
              <th style={{ padding: '1rem 1.5rem' }}>UNIT PRICE</th>
              <th style={{ padding: '1rem 1.5rem' }}>TOTAL VALUE</th>
              <th style={{ padding: '1rem 1.5rem' }}>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid var(--border)', fontSize: '0.9rem' }}>
                <td style={{ padding: '1.25rem 1.5rem', fontWeight: '600' }}>{item.name}</td>
                <td style={{ padding: '1.25rem 1.5rem', color: 'var(--text-secondary)' }}>{item.category}</td>
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ 
                      width: '8px', 
                      height: '8px', 
                      borderRadius: '50%', 
                      background: item.stock < 20 ? 'var(--error)' : 'var(--success)' 
                    }}></span>
                    {item.stock}
                  </div>
                </td>
                <td style={{ padding: '1.25rem 1.5rem' }}>Rp {item.price.toLocaleString()}</td>
                <td style={{ padding: '1.25rem 1.5rem', fontWeight: '600' }}>Rp {(item.stock * item.price).toLocaleString()}</td>
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <button 
                    onClick={() => handleRestock(item.id)}
                    style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                  >
                    Restock <ArrowUpRight size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
