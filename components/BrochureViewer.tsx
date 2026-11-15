'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

/** ดูโบรชัวร์ทีละหน้า: ปุ่มก่อนหน้า/ถัดไป ลูกศรคีย์บอร์ด ปัดซ้าย-ขวาบนมือถือ และแถบภาพย่อ */
export default function BrochureViewer({ slides }: { slides: string[] }) {
  const [i, setI] = useState(0);
  const n = slides.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);
  const thumbs = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const el = thumbs.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [i]);

  if (!n) return null;
  return (
    <div
      className="br-viewer"
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="โบรชัวร์ VBAC"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(i + 1);
        if (e.key === 'ArrowLeft') go(i - 1);
      }}
    >
      <div
        className="br-stage"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
          touchX.current = null;
        }}
      >
        <img src={slides[i]} alt={`โบรชัวร์ VBAC หน้า ${i + 1} จาก ${n}`} width={1280} height={720} />
        <button type="button" className="br-nav br-prev" onClick={() => go(i - 1)} aria-label="หน้าก่อนหน้า">‹</button>
        <button type="button" className="br-nav br-next" onClick={() => go(i + 1)} aria-label="หน้าถัดไป">›</button>
      </div>
      <div className="br-bar">
        <span aria-live="polite">หน้า {i + 1} / {n}</span>
        <a href={slides[i]} target="_blank" rel="noopener noreferrer">เปิดภาพเต็ม / บันทึกภาพ ↗</a>
      </div>
      <div className="br-thumbs" ref={thumbs}>
        {slides.map((s, k) => (
          <button key={s} type="button" onClick={() => go(k)} className={k === i ? 'br-on' : ''} aria-label={`ไปหน้า ${k + 1}`} aria-current={k === i}>
            <img src={s} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}
