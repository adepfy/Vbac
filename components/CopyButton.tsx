'use client';
import { useState } from 'react';

/** ปุ่มคัดลอกข้อความ (เช่น เลขบัญชี) — แสดง "คัดลอกแล้ว" 2 วินาที */
export default function CopyButton({ text, label = 'คัดลอก' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement('textarea');
      t.value = text;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  }
  return (
    <button type="button" onClick={copy} className={`cp-btn${done ? ' cp-done' : ''}`} aria-live="polite">
      {done ? 'คัดลอกแล้ว ✓' : label}
    </button>
  );
}
