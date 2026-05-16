"use client";

import { useState, useEffect } from 'react';
import { TrendingUp, Users, ShoppingBag, CreditCard, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { getDashboardStats } from '@/lib/actions';

export default function DashboardOverview() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      const data = await getDashboardStats();
      setStats(data);
      setLoading(false);
    }
    loadStats();
  }, []);

  if (loading || !stats) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  const statCards = [
    { title: 'Total Sales', value: `Rp ${stats.totalSales.toLocaleString()}`, change: '+0%', icon: <TrendingUp size={24} />, color: '#10b981' },
    { title: 'Active Products', value: stats.productsCount.toString(), change: '+0%', icon: <Users size={24} />, color: '#6366f1' },
    { title: 'Orders', value: stats.ordersCount.toString(), change: '+0%', icon: <ShoppingBag size={24} />, color: '#f59e0b' },
    { title: 'Avg Order', value: `Rp ${(stats.totalSales / (stats.ordersCount || 1)).toLocaleString()}`, change: '+0%', icon: <CreditCard size={24} />, color: '#ec4899' },
  ];

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Dashboard Overview</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome back! Here's what's happening today.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {statCards.map((stat, i) => (
          <div key={i} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{stat.title}</p>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{stat.value}</h3>
              <p style={{ color: '#10b981', fontSize: '0.8rem', fontWeight: '600' }}>{stat.change} <span style={{ color: 'var(--text-secondary)', fontWeight: '400' }}>vs last month</span></p>
            </div>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${stat.color}15`, color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Sales Analytics Preview</h3>
          </div>
          <div style={{ position: 'relative', height: '300px', width: '100%', background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p style={{ color: 'var(--text-secondary)' }}>Chart will appear here as more data is collected</p>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--bg-secondary), transparent)', pointerEvents: 'none' }}></div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>Recent Transactions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {stats.recentTransactions.length === 0 ? (
              <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '1rem' }}>No recent orders</div>
            ) : (
              stats.recentTransactions.map((trx: any) => (
                <div key={trx.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>Order #TRX-{trx.id.toString().padStart(4, '0')}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{new Date(trx.created_at).toLocaleTimeString()}</div>
                  </div>
                  <div style={{ fontWeight: '700', color: '#10b981' }}>+ Rp {trx.total_amount.toLocaleString()}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
