"use client";

import { useState, useEffect } from 'react';
import { getTransactions } from '@/lib/actions';
import { Loader2 } from 'lucide-react';

export default function HistoryPage() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTransactions() {
      const data = await getTransactions();
      setTransactions(data);
      setLoading(false);
    }
    loadTransactions();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Transaction History</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Review and manage all past sales transactions.</p>
      </div>

      <div className="card" style={{ padding: '0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              <th style={{ padding: '1rem 1.5rem' }}>TRANSACTION ID</th>
              <th style={{ padding: '1rem 1.5rem' }}>DATE & TIME</th>
              <th style={{ padding: '1rem 1.5rem' }}>TYPE</th>
              <th style={{ padding: '1rem 1.5rem' }}>ITEMS</th>
              <th style={{ padding: '1rem 1.5rem' }}>TOTAL</th>
              <th style={{ padding: '1rem 1.5rem' }}>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  No transactions found.
                </td>
              </tr>
            ) : (
              transactions.map((trx) => (
                <tr key={trx.id} style={{ borderBottom: '1px solid var(--border)', fontSize: '0.9rem' }}>
                  <td style={{ padding: '1.25rem 1.5rem', fontWeight: '600', color: 'var(--accent)' }}>TRX-{trx.id.toString().padStart(4, '0')}</td>
                  <td style={{ padding: '1.25rem 1.5rem', color: 'var(--text-secondary)' }}>{new Date(trx.created_at).toLocaleString()}</td>
                  <td style={{ padding: '1.25rem 1.5rem', textTransform: 'capitalize' }}>{trx.type}</td>
                  <td style={{ padding: '1.25rem 1.5rem' }}>{trx.items_count} Items</td>
                  <td style={{ padding: '1.25rem 1.5rem', fontWeight: '600' }}>Rp {trx.total_amount.toLocaleString()}</td>
                  <td style={{ padding: '1.25rem 1.5rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '20px', 
                      fontSize: '0.75rem', 
                      fontWeight: '600',
                      background: 'rgba(16, 185, 129, 0.1)',
                      color: 'var(--success)',
                      border: '1px solid var(--success)'
                    }}>
                      Completed
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
