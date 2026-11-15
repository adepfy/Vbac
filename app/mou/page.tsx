import type { Metadata } from 'next';
import Header from '@/components/Header';
import FloatingContact from '@/components/FloatingContact';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import SectionTitle from '@/components/SectionTitle';
import { getAbout } from '@/lib/content';
import { mediaUrlOrLive } from '@/lib/media';

export const metadata: Metadata = {
  title: 'ความร่วมมือ (MOU) กับมหาวิทยาลัยและสถานประกอบการ — VBAC',
  description:
    'เครือข่ายความร่วมมือของ VBAC กับมหาวิทยาลัยชั้นนำสำหรับเรียนต่อปริญญาตรี และสถานประกอบการสำหรับฝึกงาน หารายได้ระหว่างเรียน และทำงานหลังเรียนจบ',
};

export const revalidate = 300;

// โลโก้จากโฟลเดอร์ images/mou/ ของเว็บเดิม — เพิ่ม/ลบพันธมิตรได้ที่นี่
const UNIVERSITIES = [
  { file: 'spu.jpg', name: 'มหาวิทยาลัยศรีปทุม' },
  { file: 'dpu.jpg', name: 'มหาวิทยาลัยธุรกิจบัณฑิตย์' },
  { file: 'kasem.jpg', name: 'มหาวิทยาลัยเกษมบัณฑิต' },
  { file: 'rajapark.jpg', name: 'สถาบันรัชต์ภาคย์' },
  { file: 'utcc.jpg', name: 'มหาวิทยาลัยหอการค้าไทย' },
  { file: 'svit.jpg', name: 'SVIT' },
  { file: 'kirk.jpg', name: 'มหาวิทยาลัยเกริก' },
  { file: 'saintjohn.jpg', name: 'มหาวิทยาลัยเซนต์จอห์น' },
];
const COMPANIES = [
  { file: 'asiatout.png', name: 'Asia Tour Holding' },
  { file: 'index.jpg', name: 'Index Living Mall' },
  { file: 'homeservice.jpg', name: 'Index Home Service' },
  { file: 'Burger-king.png', name: 'Burger King' },
  { file: 'DQ.png', name: 'Dairy Queen' },
  { file: 'basil.png', name: 'Basil Thai Kitchen' },
  { file: 'benihana.png', name: 'Benihana' },
  { file: 'bluecup.png', name: 'BlueCup Coffee' },
  { file: 'coffeeclub.png', name: 'The Coffee Club' },
  { file: 'cusino.jpg', name: 'Cusino' },
  { file: 'flynsenses.png', name: 'Fly n Senses Airline Academy' },
  { file: 'jeffer.png', name: 'Jeffer' },
  { file: 'logica.jpg', name: 'Logica Office Furniture' },
  { file: 'minorfood.png', name: 'Minor Food' },
  { file: 'pizza.png', name: 'The Pizza Company' },
  { file: 'riverside.png', name: 'Riverside' },
  { file: 'serta.jpg', name: 'Serta' },
  { file: 'sizzer.png', name: 'Sizzler' },
  { file: 'tagandtalk.png', name: 'Tag and Talk' },
  { file: 'thaiepress.png', name: 'ThaiExpress' },
  { file: 'theraflex.jpg', name: 'Theraflex' },
];
const PHOTOS = ['images/mou_new1.jpg', 'images/mou_new.jpg', 'images/mou_new2.jpg', 'images/mou_new3.jpg', 'images/mou1.jpg', 'images/mou2.jpg'];

// วัตถุประสงค์ศูนย์ Career Hub จากหน้าความร่วมมือของเว็บเดิม
const GOALS = [
  { t: 'เตรียมความพร้อมก่อนจบ', d: 'อบรมบุคลิกภาพและมารยาทสังคม การสื่อสารภาษาต่างประเทศ การเขียนเรซูเม่และสัมภาษณ์งาน ตามความถนัดและสาขาอาชีพ' },
  { t: 'เชื่อมนักศึกษากับสถานประกอบการ', d: 'จับคู่นักศึกษาปัจจุบันและผู้สำเร็จการศึกษากับสถานประกอบการที่ได้มาตรฐาน ทั้งงานหารายได้ระหว่างเรียนและงานประจำ' },
  { t: 'ต่อปริญญาตรีแบบเทียบโอน', d: 'เรียนต่อกับมหาวิทยาลัยเครือข่ายในหลักสูตรเทียบโอน ได้ทั้งการเทียบโอนรายวิชา ส่วนลดค่าเล่าเรียน และการดูแลต่อเนื่อง' },
];

function LogoGrid({ items, label }: { items: { file: string; name: string }[]; label: string }) {
  return (
    <ul className="mou-logos" aria-label={label}>
      {items.map((x) => (
        <li key={x.file}>
          <img src={mediaUrlOrLive(`images/mou/${x.file}`)} alt={x.name} loading="lazy" />
          <span>{x.name}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function MouPage() {
  const about = await getAbout();
  return (
    <div className="page-root">
      <FloatingContact about={about} />
      <Header />
      <main>
        <PageHero
          title="ความร่วมมือ (MOU)"
          subtitle={`เครือข่ายมหาวิทยาลัย ${UNIVERSITIES.length} แห่ง และสถานประกอบการกว่า ${COMPANIES.length} แห่ง พร้อมรองรับนักศึกษา VBAC ทั้งเรียนต่อและทำงาน`}
          crumbs={[{ label: 'หน้าแรก', href: '/vbac_next/' }, { label: 'เกี่ยวกับวิทยาลัย', href: '/vbac_next/about' }, { label: 'ความร่วมมือ' }]}
        />

        <nav aria-label="หัวข้อในหน้าความร่วมมือ" className="ab-subnav">
          <div className="ab-wrap ab-chips">
            <a href="#careerhub" className="ab-chip">Career Hub</a>
            <a href="#university" className="ab-chip">มหาวิทยาลัย<span className="st-count">{UNIVERSITIES.length}</span></a>
            <a href="#company" className="ab-chip">สถานประกอบการ<span className="st-count">{COMPANIES.length}</span></a>
            <a href="#photos" className="ab-chip">ภาพการลงนาม</a>
          </div>
        </nav>

        <section aria-labelledby="careerhub" className="ab-section">
          <SectionTitle id="careerhub" accent=" Career Hub">ศูนย์</SectionTitle>
          <div className="ab-wrap">
            <p className="ab-lead mou-lead">
              “Career Hub” ศูนย์เตรียมความพร้อมเพื่อการศึกษาต่อและการทำงาน ทำงานร่วมกับมหาวิทยาลัยและสถานประกอบการที่ลงนามความร่วมมือกับวิทยาลัย
            </p>
            <div className="ab-missions">
              {GOALS.map((g, i) => (
                <div key={g.t} className="ab-mission">
                  <span className="ab-num">{i + 1}</span>
                  <p>{g.t}</p>
                  <span className="mou-goal">{g.d}</span>
                </div>
              ))}
            </div>
            <div className="pg-actions mou-actions">
              <a href="https://www.vbac.ac.th/Register/MouWork" target="_blank" rel="noopener noreferrer" className="ln-btn ln-btn-red">แบบสำรวจความต้องการหารายได้ระหว่างเรียน</a>
              <a href="https://web.facebook.com/VBAC-Career-Hub-901093873340852/" target="_blank" rel="noopener noreferrer" className="ln-btn ln-btn-outline">Facebook: VBAC Career Hub</a>
            </div>
          </div>
        </section>

        <section aria-labelledby="university" className="ab-section ab-pink">
          <div className="netr" aria-hidden="true" style={{ right: '-60px', top: '20px', width: '560px', height: '385px', opacity: 0.12 }} />
          <SectionTitle id="university" accent=" University">MOU</SectionTitle>
          <div className="ab-wrap">
            <p className="ab-body ln-intro">มหาวิทยาลัยเครือข่ายสำหรับเรียนต่อปริญญาตรีหลังจบ ปวส. ในหลักสูตรเทียบโอน</p>
            <LogoGrid items={UNIVERSITIES} label="มหาวิทยาลัยเครือข่าย" />
          </div>
        </section>

        <section aria-labelledby="company" className="ab-section">
          <SectionTitle id="company" accent=" Company">MOU</SectionTitle>
          <div className="ab-wrap">
            <p className="ab-body ln-intro">สถานประกอบการที่ร่วมมือกับวิทยาลัย สำหรับฝึกประสบการณ์ หารายได้ระหว่างเรียน และทำงานหลังเรียนจบ</p>
            <LogoGrid items={COMPANIES} label="สถานประกอบการเครือข่าย" />
          </div>
        </section>

        <section aria-labelledby="photos" className="ab-section ab-pink">
          <SectionTitle id="photos" accent="การลงนาม">ภาพ</SectionTitle>
          <div className="ab-wrap">
            <ul className="mou-photos">
              {PHOTOS.map((p, i) => {
                const src = mediaUrlOrLive(p);
                return (
                  <li key={p}>
                    <a href={src} target="_blank" rel="noopener noreferrer" className="card">
                      <img src={src} alt={`ภาพการลงนามความร่วมมือ VBAC ${i + 1}`} loading="lazy" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <Footer about={about} />
    </div>
  );
}
