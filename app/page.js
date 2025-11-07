"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [now, setNow] = useState("");

  useEffect(() => {
    const update = () => setNow(new Date().toLocaleString());
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <main style={{
      minHeight: '100vh',
      display: 'grid',
      placeItems: 'center',
      padding: '2rem'
    }}>
      <div style={{
        width: 'min(880px, 100%)',
        display: 'grid',
        gap: '1.25rem',
        textAlign: 'center',
        background: 'rgba(255,255,255,0.6)',
        border: '1px solid #e2e8f0',
        borderRadius: '16px',
        padding: '2rem',
        boxShadow: '0 10px 30px rgba(2, 6, 23, 0.06)'
      }}>
        <div style={{fontSize: '3rem', fontWeight: 800}}>Hi ??</div>
        <p style={{fontSize: '1.125rem', color: '#334155'}}>Welcome to your fresh Next.js app deployed on Vercel.</p>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.75rem',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Type your name"
            style={{
              padding: '0.75rem 1rem',
              borderRadius: 10,
              border: '1px solid #cbd5e1',
              fontSize: '1rem',
              outline: 'none',
              width: 'min(280px, 100%)'
            }}
          />
          <span style={{fontSize: '1rem', color: '#475569'}}>Current time: {now}</span>
        </div>
        <div style={{
          marginTop: '0.5rem',
          fontSize: '1.25rem',
          fontWeight: 600
        }}>
          {name ? `Hello, ${name}!` : 'Hello, friend!'}
        </div>
        <div style={{fontSize: '0.875rem', color: '#64748b'}}>Project: agentic-edfe2027</div>
      </div>
    </main>
  );
}
