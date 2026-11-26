/** หัวข้อ section แบบเรียบ: kicker เล็ก + หัวข้อ + ลิงก์ "ดูทั้งหมด" ทางขวา */
export default function HomeHead({ id, kicker, title, href, more = 'ดูทั้งหมด' }: { id: string; kicker: string; title: React.ReactNode; href?: string; more?: string }) {
  return (
    <div className="hm-head">
      <div>
        <span className="hm-kicker">{kicker}</span>
        <h2 id={id}>{title}</h2>
      </div>
      {href && (
        <a href={href} className="hm-more">
          {more}
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
        </a>
      )}
    </div>
  );
}
