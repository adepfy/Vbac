import type { Metadata } from 'next';
import Header from '@/components/Header';
import FloatingContact from '@/components/FloatingContact';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import BrochureViewer from '@/components/BrochureViewer';
import { getAbout, ADMISSION_HOTLINES } from '@/lib/content';
import { mediaUrlOrLive } from '@/lib/media';

export const metadata: Metadata = {
  title: 'โบรชัวร์ VBAC — แนะนำวิทยาลัย',
  description: 'โบรชัวร์แนะนำวิทยาลัยเทคโนโลยีวิบูลย์บริหารธุรกิจ รามอินทรา (VBAC) หลักสูตร ปวช. / ปวส. 8 สาขา สิ่งอำนวยความสะดวก และกิจกรรม',
};

export const revalidate = 300;

// ภาพสไลด์จากโฟลเดอร์ images/brochure/ ของเว็บเดิม (1.jpg ... 41.jpg)
// หน้า 39–40 เป็นโปรโมชันปีการศึกษา 2564 ที่หมดอายุแล้ว จึงไม่แสดง — ถ้ามีสไลด์ใหม่ เพิ่มเลขหน้าใน PAGES ได้เลย
const PAGES = Array.from({ length: 41 }, (_, i) => i + 1).filter((n) => n !== 39 && n !== 40);

export default async function BrochurePage() {
  const about = await getAbout();
  const slides = PAGES.map((n) => mediaUrlOrLive(`images/brochure/${n}.jpg`));
  return (
    <div className="page-root">
      <FloatingContact about={about} />
      <Header />
      <main>
        <PageHero
          title="โบรชัวร์ VBAC"
          subtitle="รู้จักวิทยาลัยใน 1 นาที — หลักสูตร 8 สาขา อาคารเรียน ห้องปฏิบัติการ และกิจกรรมของน้องๆ VBAC"
          crumbs={[{ label: 'หน้าแรก', href: '/vbac_next/' }, { label: 'โบรชัวร์' }]}
        />
        <section aria-label="โบรชัวร์" className="ab-section br-section">
          <div className="ab-wrap">
            <BrochureViewer slides={slides} />
            <p className="st-hint">กดปุ่ม ‹ › ใช้ลูกศรบนคีย์บอร์ด หรือปัดซ้าย-ขวาบนมือถือเพื่อเปลี่ยนหน้า</p>
          </div>
        </section>
        <section aria-label="ติดต่อสมัครเรียน" className="ab-section">
          <div className="ab-wrap">
            <div className="ln-cta">
              <h3>สนใจเรียนที่ VBAC?</h3>
              <p>สมัครเรียนออนไลน์ได้ทันที หรือโทรคุยกับครูแนะแนว</p>
              <div className="ln-cta-btns">
                <a href="/vbac_next/register" className="ln-btn ln-btn-yellow">สมัครเรียนออนไลน์</a>
                <a href="/vbac_next/programs" className="ln-btn ln-btn-light">ดูหลักสูตร 8 สาขา</a>
                {ADMISSION_HOTLINES.map((h) => (
                  <a key={h.tel} href={`tel:${h.tel.replace(/\D/g, '')}`} className="ln-btn ln-btn-ghost">{h.name} {h.tel}</a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer about={about} />
    </div>
  );
}
