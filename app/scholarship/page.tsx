import type { Metadata } from 'next';
import Header from '@/components/Header';
import FloatingContact from '@/components/FloatingContact';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import SectionTitle from '@/components/SectionTitle';
import { getAbout, ADMISSION_HOTLINES } from '@/lib/content';

export const metadata: Metadata = {
  title: 'ทุนการศึกษาและสิทธิพิเศษ — VBAC',
  description: 'ทุนการศึกษา สิทธิพิเศษนักศึกษาใหม่ กองทุน กยศ. ส่วนลดเรียนต่อปริญญาตรีกับมหาวิทยาลัยเครือข่าย และงานหารายได้ระหว่างเรียน ที่ VBAC',
};

export const revalidate = 300;

/**
 * ทุนของวิทยาลัย — ระบบเดิมไม่มีข้อมูลรายละเอียดทุน จึงยังว่างไว้
 * เพิ่มรายการได้ตามรูปแบบนี้ แล้วส่วน "ทุนของวิทยาลัย" จะแสดงขึ้นเอง:
 *   { name: 'ทุนเรียนดี', who: 'นักศึกษาใหม่ที่มีเกรดเฉลี่ย ...', benefit: 'ลดค่าเล่าเรียน ...' },
 */
const COLLEGE_SCHOLARSHIPS: { name: string; who: string; benefit: string }[] = [];

const SUPPORTS = [
  {
    tag: 'นักศึกษาใหม่',
    title: 'สิทธิพิเศษและทุนการศึกษา Dek70',
    text: 'น้องๆ ที่สมัครเรียนปีการศึกษา 2570 ล่วงหน้า รับสิทธิพิเศษพร้อมทุนการศึกษา เงื่อนไขและจำนวนทุนสอบถามครูแนะแนวได้โดยตรง',
    href: '/vbac_next/register',
    cta: 'สมัครเรียนออนไลน์',
  },
  {
    tag: 'กู้ยืมเพื่อการศึกษา',
    title: 'กองทุน กยศ.',
    text: 'กู้ยืมค่าเล่าเรียนและค่าใช้จ่ายที่เกี่ยวเนื่องกับการศึกษา เรียนก่อน ผ่อนชำระคืนหลังเรียนจบ ได้ทั้ง ปวช. และ ปวส.',
    href: '/vbac_next/loan',
    cta: 'ดูขั้นตอนกู้ยืม',
  },
  {
    tag: 'ต่อปริญญาตรี',
    title: 'ส่วนลดค่าเล่าเรียนกับมหาวิทยาลัยเครือข่าย',
    text: 'จบ ปวส. แล้วต่อปริญญาตรีหลักสูตรเทียบโอนกับมหาวิทยาลัยที่ลงนาม MOU ได้สิทธิ์เทียบโอนรายวิชาและส่วนลดค่าเล่าเรียน',
    href: '/vbac_next/mou#university',
    cta: 'ดูมหาวิทยาลัยเครือข่าย',
  },
  {
    tag: 'หารายได้ระหว่างเรียน',
    title: 'งานพาร์ตไทม์กับสถานประกอบการ MOU',
    text: 'ศูนย์ Career Hub จับคู่นักศึกษากับสถานประกอบการเครือข่าย เพื่อหารายได้ระหว่างเรียนและสะสมประสบการณ์ทำงาน',
    href: '/vbac_next/mou#careerhub',
    cta: 'รู้จัก Career Hub',
  },
];

export default async function ScholarshipPage() {
  const about = await getAbout();
  return (
    <div className="page-root">
      <FloatingContact about={about} />
      <Header />
      <main>
        <PageHero
          title="ทุนการศึกษาและสิทธิพิเศษ"
          subtitle="เรื่องเงินไม่ควรเป็นอุปสรรคของการเรียน — VBAC มีหลายทางช่วยให้น้องๆ เรียนจนจบ และต่อยอดได้"
          crumbs={[{ label: 'หน้าแรก', href: '/vbac_next/' }, { label: 'บริการนักศึกษา' }, { label: 'ทุนการศึกษา' }]}
        />

        <section aria-labelledby="supports" className="ab-section">
          <SectionTitle id="supports" accent="ช่วยเรื่องค่าเรียน">ตัวช่วย</SectionTitle>
          <div className="ab-wrap">
            <ul className="sc-grid">
              {SUPPORTS.map((s, i) => (
                <li key={s.title} className={`sc-card${i === 0 ? ' sc-hot' : ''}`}>
                  <span className="sc-tag">{s.tag}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a href={s.href}>
                    {s.cta}
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {COLLEGE_SCHOLARSHIPS.length > 0 && (
          <section aria-labelledby="college" className="ab-section ab-pink">
            <SectionTitle id="college" accent="ของวิทยาลัย">ทุน</SectionTitle>
            <div className="ab-wrap">
              <ul className="sc-list">
                {COLLEGE_SCHOLARSHIPS.map((s) => (
                  <li key={s.name}>
                    <strong>{s.name}</strong>
                    <span><b>คุณสมบัติ:</b> {s.who}</span>
                    <span><b>สิทธิประโยชน์:</b> {s.benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section aria-labelledby="ask" className={`ab-section${COLLEGE_SCHOLARSHIPS.length ? '' : ' ab-pink'}`}>
          <SectionTitle id="ask" accent="ทุนกับครูแนะแนว">สอบถาม</SectionTitle>
          <div className="ab-wrap ln-contact">
            <div className="ln-cta">
              <h3>อยากรู้ว่าได้ทุนอะไรบ้าง?</h3>
              <p>ทุนและสิทธิพิเศษเปลี่ยนไปในแต่ละปีการศึกษา โทรหรือแชทกับครูแนะแนวเพื่อเช็กสิทธิ์ของน้องๆ ได้เลย</p>
              <div className="ln-cta-btns">
                <a href={about.line} target="_blank" rel="noopener noreferrer" className="ln-btn ln-btn-line">แชท LINE</a>
                <a href="/vbac_next/register" className="ln-btn ln-btn-yellow">สมัครเรียนออนไลน์</a>
              </div>
            </div>
            <div className="ln-official card">
              <span className="ab-kicker">สายด่วนครูแนะแนว</span>
              {ADMISSION_HOTLINES.map((h) => (
                <a key={h.tel} href={`tel:${h.tel.replace(/\D/g, '')}`}>
                  <strong>{h.tel}</strong>
                  <span>{h.name}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer about={about} />
    </div>
  );
}
