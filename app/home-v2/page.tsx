import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import FloatingContact from '@/components/FloatingContact';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HomeHero from '@/components/home/HomeHero';
import QuickLinks from '@/components/home/QuickLinks';
import HomeHead from '@/components/home/HomeHead';
import { getAbout, getBanners, getCalendar, getLatestNews, thaiDate } from '@/lib/content';
import { PROGRAMS } from '@/lib/programs';
import { idols } from '@/data/site';

// หน้าแรกเวอร์ชันเรียบ (ตัวอย่างให้เทียบกับของเดิม) — ยังไม่ให้ Google เก็บ
export const metadata: Metadata = {
  title: 'VBAC — วิทยาลัยเทคโนโลยีวิบูลย์บริหารธุรกิจ รามอินทรา',
  robots: { index: false, follow: false },
};

export const revalidate = 300;

const FAQS = [
  { q: 'VBAC เปิดสอนระดับไหนบ้าง?', a: 'เปิดสอนระดับ ปวช. (3 ปี) และ ปวส. (2 ปี) รวม 8 สาขาวิชา', href: '/vbac_next/programs', link: 'ดูหลักสูตรทั้งหมด' },
  { q: 'กู้ กยศ. ได้ไหม?', a: 'ได้ ทั้งระดับ ปวช. และ ปวส. ยื่นกู้ผ่านแอป กยศ. Connect โดยมีงาน กยศ. ของวิทยาลัยช่วยดูแล', href: '/vbac_next/loan', link: 'ดูขั้นตอนกู้ยืม' },
  { q: 'จบ ปวส. แล้วต่อปริญญาตรีได้ที่ไหน?', a: 'ต่อได้กับมหาวิทยาลัยเครือข่ายที่ลงนาม MOU ในหลักสูตรเทียบโอน พร้อมส่วนลดค่าเล่าเรียน', href: '/vbac_next/mou#university', link: 'ดูมหาวิทยาลัยเครือข่าย' },
  { q: 'ค่าเทอมเท่าไหร่ และชำระอย่างไร?', a: 'สอบถามอัตราค่าเทอมได้ที่ครูแนะแนว ชำระโดยโอนเข้าบัญชีวิทยาลัย แล้วส่งหลักฐานเพื่อรับใบเสร็จ', href: '/vbac_next/payment', link: 'ดูช่องทางชำระเงิน' },
];

export default async function HomeV2() {
  const [about, banners, calendar, news] = await Promise.all([getAbout(), getBanners(), getCalendar(), getLatestNews(3)]);
  const [lead, ...more] = news;
  const events = calendar.events.slice(0, 5);

  return (
    <div className="page-root hm">
      <FloatingContact about={about} />
      <Header />
      <main>
        <HomeHero banners={banners} />
        <QuickLinks />

        {/* หลักสูตร */}
        <section aria-labelledby="h-programs" className="hm-section">
          <div className="hm-wrap">
            <HomeHead id="h-programs" kicker="หลักสูตร ปวช. / ปวส." title={<>เลือกเรียน <em>8 สาขา</em> ที่ใช่</>} href="/vbac_next/programs" more="ดูหลักสูตรทั้งหมด" />
            <ul className="hm-programs">
              {PROGRAMS.map((p) => (
                <li key={p.slug}>
                  <a href={`/vbac_next/programs/${p.slug}`} style={{ '--pc': p.color } as CSSProperties}>
                    <span className="hm-pcode">{p.code}</span>
                    <strong>{p.th}</strong>
                    <span className="hm-pen">{p.en}</span>
                    <span className="hm-plevel">{p.levels.join(' · ')}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ข่าว + ปฏิทิน */}
        <section aria-labelledby="h-news" className="hm-section hm-tint">
          <div className="hm-wrap hm-news">
            <div className="hm-news-main">
              <HomeHead id="h-news" kicker="VBAC NEWS" title="ข่าวและกิจกรรม" href="/vbac_next/news" />
              {lead ? (
                <div className="hm-news-grid">
                  <a href={`/vbac_next/news/${lead.id}`} className="hm-news-lead">
                    <img src={lead.img} alt="" loading="lazy" />
                    <span>
                      <small>{thaiDate(lead.date)}</small>
                      <strong>{lead.title}</strong>
                    </span>
                  </a>
                  <div className="hm-news-list">
                    {more.map((n) => (
                      <a key={n.id} href={`/vbac_next/news/${n.id}`}>
                        <img src={n.img} alt="" loading="lazy" />
                        <span>
                          <small>{thaiDate(n.date)}</small>
                          <strong>{n.title}</strong>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="hm-empty">ยังไม่มีข่าวล่าสุด</p>
              )}
            </div>
            <aside aria-labelledby="h-cal" className="hm-cal">
              <span className="hm-kicker">ปฏิทินกิจกรรม</span>
              <h2 id="h-cal">{calendar.label}</h2>
              <ul>
                {events.map((e, i) => (
                  <li key={i} className={e.status === 'ผ่านไปแล้ว' ? 'hm-past' : ''}>
                    <span className="hm-date">
                      <b>{e.day}</b>
                      {e.month && <small>{e.month}</small>}
                    </span>
                    <span className="hm-ev">
                      <strong>{e.title}</strong>
                      <small>{e.status}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        {/* ศิษย์เก่า */}
        <section aria-labelledby="h-idols" className="hm-section">
          <div className="hm-wrap">
            <HomeHead id="h-idols" kicker="VBAC IDOLS" title="ศิษย์เก่าที่ประสบความสำเร็จ" />
            <ul className="hm-idols">
              {idols.slice(0, 4).map((x) => (
                <li key={x.img}>
                  <img src={x.img} alt={`${x.name} — ${x.role}`} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="h-faq" className="hm-section hm-tint">
          <div className="hm-wrap hm-faq-wrap">
            <HomeHead id="h-faq" kicker="คำถามที่พบบ่อย" title="อยากเรียนที่ VBAC ต้องรู้อะไรบ้าง?" />
            <div className="hm-faqs">
              {FAQS.map((f) => (
                <details key={f.q} className="faq hm-faq">
                  <summary>
                    {f.q}
                    <span className="plus" aria-hidden="true">+</span>
                  </summary>
                  <p>
                    {f.a} <a href={f.href}>{f.link} →</a>
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section aria-labelledby="h-apply" className="hm-section">
          <div className="hm-wrap">
            <div className="hm-cta">
              <div>
                <h2 id="h-apply">พร้อมเริ่มต้นแล้วใช่ไหม?</h2>
                <p>สมัครออนไลน์ได้ภายใน 5 นาที หรือแอด LINE คุยกับครูแนะแนวได้ทุกวัน</p>
              </div>
              <div className="hm-cta-btns">
                <a href="/vbac_next/register" className="hm-btn hm-btn-yellow">สมัครเรียนออนไลน์</a>
                <a href={about.line} target="_blank" rel="noopener noreferrer" className="hm-btn hm-btn-line">แอด LINE</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer about={about} />
    </div>
  );
}
