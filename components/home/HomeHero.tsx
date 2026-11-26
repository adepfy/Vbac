'use client';
import { useEffect, useState } from 'react';
import type { Banner } from '@/lib/content';

/** Hero แบบเรียบ: ข้อความ + ปุ่มเดียวที่เด่น + สไลด์แบนเนอร์ (ลายเครือข่ายเหลือชุดเดียว ไม่มีรูปทรงลอย) */
export default function HomeHero({ banners }: { banners: Banner[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (banners.length < 2) return;
    const t = setInterval(() => setActive((a) => (a + 1) % banners.length), 6000);
    return () => clearInterval(t);
  }, [active, banners.length]);

  return (
    <div className="hm-hero">
      <div className="net" aria-hidden="true" style={{ right: '-60px', top: '0', width: '600px', height: '412px', opacity: 0.18, transform: 'scaleX(-1)' }} />
      <section id="top" className="hm-hero-in">
        <div className="hm-hero-text">
          <span className="hm-badge">เปิดรับสมัคร ปวช. / ปวส. ปีการศึกษา 2570</span>
          <h1>
            เปลี่ยนเรื่องเรียน
            <br />
            ให้เป็น<span>เรื่องสนุก!</span>
          </h1>
          <p>8 สาขาวิชาที่ตลาดงานต้องการ เรียนจริง ลงมือทำจริง พร้อมเส้นทางต่อปริญญาตรี</p>
          <div className="hm-hero-btns">
            <a href="/vbac_next/register" className="hm-btn hm-btn-yellow">
              สมัครเรียนออนไลน์
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a href="/vbac_next/programs" className="hm-btn hm-btn-ghost">ดูหลักสูตร</a>
          </div>
        </div>
        {banners.length > 0 && (
          <div className="hm-hero-media">
            <div className="bn js hm-banner" role="region" aria-label="แบนเนอร์ประชาสัมพันธ์">
              {banners.map((b, i) => {
                const img = <img src={b.img} alt={b.alt} loading={i === 0 ? 'eager' : 'lazy'} />;
                return (
                  <div key={i} className={`sl${active === i ? ' on' : ''}`}>
                    <div aria-hidden="true" className="bn-blur" style={{ backgroundImage: `url("${b.img}")` }} />
                    {b.link ? <a href={b.link}>{img}</a> : img}
                  </div>
                );
              })}
            </div>
            {banners.length > 1 && (
              <div className="dots-row js hm-dots">
                {banners.map((_, i) => (
                  <button key={i} type="button" aria-label={`ไปที่สไลด์ ${i + 1}`} aria-current={active === i ? 'true' : undefined} className={`dot${active === i ? ' on' : ''}`} onClick={() => setActive(i)} />
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
