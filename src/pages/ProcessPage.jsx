import React from 'react';
import { useStore } from '../context/StoreContext';
import { PROCESS_STAGES } from '../data/seedData';
import { Leaf, Sparkles, Flame, Wind, CheckCircle2, PackageCheck, ArrowRight } from 'lucide-react';

export default function ProcessPage() {
  const { navigate } = useStore();

  const icons = { Leaf, Sparkles, Flame, Wind, CheckCircle2, PackageCheck };

  return (
    <div className="process-page-wrapper" style={{ background: 'var(--bg-secondary)', minHeight: '80vh', paddingBottom: '80px' }}>
      {/* Header */}
      <section style={{ background: '#ffffff', borderBottom: '1px solid var(--border-light)', padding: '56px 0 40px' }}>
        <div className="container">
          <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>
            <span className="section-tag">Artisanal Mastery</span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', fontWeight: 900, marginBottom: '14px' }}>
              The 6-Step Kettle Process
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              How we turn whole farm-fresh potatoes and Malabar plantains into India's crunchiest artisanal snacks.
            </p>
          </div>
        </div>
      </section>

      {/* Process Timeline Steps */}
      <section className="container" style={{ paddingTop: '56px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '56px' }}>
          {PROCESS_STAGES.map((stage, idx) => {
            const IconComp = icons[stage.icon] || Sparkles;
            const isEven = idx % 2 === 0;

            return (
              <div
                key={stage.step}
                style={{
                  background: '#ffffff',
                  borderRadius: 'var(--radius-xl)',
                  border: '1px solid var(--border-light)',
                  padding: 'clamp(24px, 4vw, 40px)',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '36px',
                  alignItems: 'center'
                }}
              >
                <div style={{ order: isEven ? 1 : 2 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--accent-gold-light)', color: 'var(--accent-gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <IconComp size={24} />
                    </div>
                    <span style={{ fontSize: '1.6rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: 'var(--accent-gold-dark)' }}>
                      STEP {stage.step}
                    </span>
                  </div>

                  <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '14px' }}>
                    {stage.title}
                  </h2>

                  <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '20px' }}>
                    {stage.desc}
                  </p>

                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-green)', background: 'var(--accent-green-light)', padding: '6px 14px', borderRadius: 'var(--radius-full)' }}>
                    <CheckCircle2 size={15} />
                    <span>Rigorous Quality Standard Tested</span>
                  </div>
                </div>

                <div style={{ order: isEven ? 2 : 1 }}>
                  <img
                    src={stage.image}
                    alt={stage.title}
                    style={{
                      width: '100%',
                      height: '320px',
                      objectFit: 'cover',
                      borderRadius: 'var(--radius-lg)',
                      boxShadow: 'var(--shadow-md)'
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '64px' }}>
          <button onClick={() => navigate('/shop')} className="btn btn-primary btn-lg">
            <span>TASTE THE KETTLE DIFFERENCE</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
