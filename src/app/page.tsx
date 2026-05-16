import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, BarChart3, ShieldCheck, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="landing-container">
      {/* Navigation */}
      <nav className="glass" style={{ position: 'fixed', top: 0, width: '100%', zIndex: 1000, padding: '1rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingCart className="gradient-text" />
            <span>SmartPOS</span>
          </div>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <Link href="#features">Features</Link>
            <Link href="/login" className="btn-primary" style={{ padding: '0.5rem 1.5rem' }}>Login</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ paddingTop: '120px', paddingBottom: '100px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div className="animate-fade-in">
            <h1 style={{ fontSize: '4rem', lineHeight: '1.1', marginBottom: '1.5rem' }}>
              Elevate Your Business with <span className="gradient-text">SmartPOS</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '500px' }}>
              The all-in-one point of sale system designed for modern retailers and restaurateurs. Fast, aesthetic, and incredibly powerful.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link href="/register" className="btn-primary" style={{ fontSize: '1.1rem' }}>Get Started Free</Link>
              <Link href="#features" className="card" style={{ padding: '0.75rem 1.5rem', border: '1px solid var(--border)' }}>Learn More</Link>
            </div>
          </div>
          <div className="animate-fade-in" style={{ position: 'relative', height: '500px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
            <Image 
              src="/hero.png" 
              alt="POS Hero" 
              fill 
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '100px 0', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Everything You Need</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Manage your entire operation from a single, intuitive dashboard.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div className="card">
              <Zap style={{ color: 'var(--accent)', marginBottom: '1rem' }} size={32} />
              <h3>Lightning Fast</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Process transactions in milliseconds with our optimized SQLite backend.</p>
            </div>
            <div className="card">
              <BarChart3 style={{ color: 'var(--accent)', marginBottom: '1rem' }} size={32} />
              <h3>Real-time Analytics</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Track your sales, stock, and profits with beautiful interactive charts.</p>
            </div>
            <div className="card">
              <ShieldCheck style={{ color: 'var(--accent)', marginBottom: '1rem' }} size={32} />
              <h3>Secure & Reliable</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Your data is encrypted and stored safely with local SQLite persistence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)' }}>© 2026 SmartPOS. Built with Next.js & Passion.</p>
        </div>
      </footer>
    </div>
  );
}
