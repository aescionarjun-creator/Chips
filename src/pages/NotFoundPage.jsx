import React from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/common/ProductCard';
import { ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  const { products, navigate } = useStore();

  const featured = products.slice(0, 4);

  return (
    <div style={{ background: 'var(--bg-secondary)', minHeight: '80vh', padding: '64px 0 80px' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <span style={{ fontSize: '4.5rem', display: 'block', marginBottom: '16px' }}>🥔</span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 900, marginBottom: '8px' }}>
          404 - Bag Not Found!
        </h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '540px', margin: '0 auto 28px', lineHeight: 1.6 }}>
          Looks like this page got crunched or devoured! Don't worry, our kitchen is still frying up fresh kettle chips.
        </p>

        <button onClick={() => navigate('/')} className="btn btn-primary btn-lg" style={{ marginBottom: '56px' }}>
          <span>Back to Home</span>
          <ArrowRight size={18} />
        </button>

        <div style={{ textAlign: 'left', borderTop: '1px solid var(--border-light)', paddingTop: '40px' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '20px' }}>
            Popular Crunchies You Might Crave
          </h2>
          <div className="grid-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
