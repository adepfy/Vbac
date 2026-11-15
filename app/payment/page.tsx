import type { Metadata } from 'next';
import Header from '@/components/Header';
import FloatingContact from '@/components/FloatingContact';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import SectionTitle from '@/components/SectionTitle';
import CopyButton from '@/components/CopyButton';
import { getAbout } from '@/lib/content';
import { mediaUrlOrLive } from '@/lib/media';

export const metadata: Metadata = {
  title: 'ช่องทางการชำระเงิน — VBAC',
  description: 'บัญชีธนาคารสำหรับชำระค่าเล่าเรียน วิทยาลัยเทคโนโลยีวิบูลย์บริหารธุรกิจ รามอินทรา และวิธีส่งหลักฐานการโอนเพื่อรับใบเสร็จ',
};

export const revalidate = 300;

// ข้อมูลจากหน้า "ช่องทางการชำระเงิน" ของเว็บเดิม — แก้ที่นี่ที่เดียว
const BANK = {
  bank: 'ธนาคารทหารไทยธนชาต (ttb)',
  branch: 'สาขารามอินทรา กม.4',
  number: '136-2-06975-7',
  type: 'ออมทรัพย์',
  name: 'วิทยาลัยเทคโนโลยีวิบูลย์บริหารธุรกิจ รามอินทรา',
};
const FAX = '0-2521-8232';
const FINANCE_TEL = '0-2521-8222-7';
const FINANCE_EXT = 'ต่อ 123, 222';
const FINANCE_EMAILS = ['pattareeras.p@gmail.com', 'patcharajarin.p@gmail.com'];

export default async function PaymentPage() {
  const about = await getAbout();
  const ways = [
    { t: 'ส่งที่ห้องการเงิน', d: 'นำหลักฐานการโอนมายื่นที่ห้องการเงินของวิทยาลัยโดยตรง' },
    { t: 'ส่งแฟกซ์', d: <>แฟกซ์ไปที่ <a href={`tel:${FAX.replace(/-/g, '')}`}>{FAX}</a> ระบุชื่อ-นามสกุลนักเรียน และเบอร์โทรผู้ปกครอง</> },
    { t: 'ส่ง LINE ให้ครูที่ปรึกษา', d: 'ส่งรูปสลิปพร้อมระบุชื่อนักเรียน (สลิปต้องเห็นข้อมูลชัดเจน)' },
    {
      t: 'ส่งอีเมลให้ฝ่ายการเงิน',
      d: (
        <>
          แนบสลิปที่เห็นข้อมูลชัดเจน ส่งไปที่{' '}
          {FINANCE_EMAILS.map((e, i) => (
            <span key={e}>
              {i > 0 && ' หรือ '}
              <a href={`mailto:${e}`}>{e}</a>
            </span>
          ))}
        </>
      ),
    },
  ];

  return (
    <div className="page-root">
      <FloatingContact about={about} />
      <Header />
      <main>
        <PageHero
          title="ช่องทางการชำระเงิน"
          subtitle="ชำระค่าเล่าเรียนด้วยการโอนเข้าบัญชีวิทยาลัย แล้วส่งหลักฐานการโอนเพื่อรับใบเสร็จทุกครั้ง"
          crumbs={[{ label: 'หน้าแรก', href: '/vbac_next/' }, { label: 'บริการนักศึกษา' }, { label: 'ช่องทางการชำระเงิน' }]}
        />

        <section aria-labelledby="account" className="ab-section">
          <SectionTitle id="account" accent="ธนาคาร">บัญชี</SectionTitle>
          <div className="ab-wrap pay-top">
            <div className="pay-card">
              <div className="pay-card-head">
                <img src={mediaUrlOrLive('images/ttb.jpg')} alt="โลโก้ธนาคารทหารไทยธนชาต" width={64} height={64} />
                <div>
                  <strong>{BANK.bank}</strong>
                  <span>{BANK.branch}</span>
                </div>
              </div>
              <div className="pay-number">
                <span>เลขที่บัญชี ({BANK.type})</span>
                <div>
                  <strong>{BANK.number}</strong>
                  <CopyButton text={BANK.number.replace(/-/g, '')} label="คัดลอกเลขบัญชี" />
                </div>
              </div>
              <div className="pay-name">
                <span>ชื่อบัญชี</span>
                <strong>{BANK.name}</strong>
              </div>
            </div>
            <div className="pay-warn">
              <span className="pay-warn-icon" aria-hidden="true">!</span>
              <div>
                <strong>วิทยาลัยใช้บัญชีนี้เพียงบัญชีเดียวเท่านั้น</strong>
                <p>ก่อนโอนทุกครั้ง ตรวจสอบเลขบัญชีและชื่อบัญชีให้ตรงกับข้อมูลในหน้านี้ หากมีผู้แจ้งให้โอนเข้าบัญชีอื่น กรุณาโทรสอบถามฝ่ายการเงินก่อน</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="proof" className="ab-section ab-pink">
          <div className="netr" aria-hidden="true" style={{ right: '-60px', top: '20px', width: '560px', height: '385px', opacity: 0.12 }} />
          <SectionTitle id="proof" accent="เพื่อออกใบเสร็จ">ส่งหลักฐาน</SectionTitle>
          <div className="ab-wrap">
            <p className="ab-body ln-intro">ส่งหลักฐานการโอนได้ 4 ช่องทาง เลือกช่องทางใดช่องทางหนึ่ง</p>
            <ol className="pay-ways">
              {ways.map((w, i) => (
                <li key={w.t}>
                  <span className="ab-num">{i + 1}</span>
                  <strong>{w.t}</strong>
                  <p>{w.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="check" className="ab-section">
          <SectionTitle id="check" accent="ก่อนและหลังโอน">ตรวจสอบ</SectionTitle>
          <div className="ab-wrap ln-contact">
            <div className="ln-cta">
              <h3>ตรวจสอบยอดค้างชำระ</h3>
              <p>สอบถามยอดที่ต้องชำระได้ที่ฝ่ายการเงิน และหลังโอนแล้ว กรุณาตรวจสอบผลการโอนและรับใบเสร็จจากฝ่ายการเงินทันที</p>
              <div className="ln-cta-btns">
                <a href={`tel:${FINANCE_TEL.split('-').slice(0, 3).join('').replace(/\D/g, '')}`} className="ln-btn ln-btn-light">โทร {FINANCE_TEL} {FINANCE_EXT}</a>
                <a href={about.line} target="_blank" rel="noopener noreferrer" className="ln-btn ln-btn-line">แชท LINE</a>
              </div>
            </div>
            <div className="ln-official card">
              <span className="ab-kicker">ต้องการความช่วยเหลือเรื่องค่าเรียน?</span>
              <a href="/vbac_next/loan">
                <strong>กู้ยืม กยศ.</strong>
                <span>กู้ยืมค่าเล่าเรียน ผ่อนคืนหลังเรียนจบ</span>
              </a>
              <a href="/vbac_next/scholarship">
                <strong>ทุนการศึกษา</strong>
                <span>ทุนและสิทธิพิเศษสำหรับนักศึกษา</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer about={about} />
    </div>
  );
}
