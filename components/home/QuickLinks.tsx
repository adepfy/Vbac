/** ทางลัด 8 ปุ่ม — รวม "การ์ดใต้แบนเนอร์" กับ "Showcase" เดิมไว้ที่เดียว */
const I = {
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5zM4 19a2 2 0 0 1 2-2h13',
  gift: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-3-6-1s4 1 6 1zm0 0c2-4 6-3 6-1s-4 1-6 1z',
  coin: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 9.5c0-1 1.3-1.8 3-1.8s3 .8 3 1.8-1.3 1.6-3 1.8-3 .8-3 1.9 1.3 1.8 3 1.8 3-.8 3-1.8M12 6.5v11',
  card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  file: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6',
  hand: 'M8 12l3 3 5-5M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0',
  team: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 3-5 6-5s6 2 6 5M17 11a2.5 2.5 0 1 0 0-5M17 14c2.5 0 4 1.7 4 4',
  news: 'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5',
};
const LINKS: { href: string; label: string; sub: string; icon: keyof typeof I }[] = [
  { href: '/vbac_next/programs', label: 'หลักสูตร 8 สาขา', sub: 'ปวช. / ปวส.', icon: 'book' },
  { href: '/vbac_next/scholarship', label: 'ทุนการศึกษา', sub: 'สิทธิพิเศษ', icon: 'gift' },
  { href: '/vbac_next/loan', label: 'กองทุน กยศ.', sub: 'กู้ยืมเพื่อการศึกษา', icon: 'coin' },
  { href: '/vbac_next/payment', label: 'ชำระค่าเทอม', sub: 'บัญชีวิทยาลัย', icon: 'card' },
  { href: '/vbac_next/brochure', label: 'โบรชัวร์', sub: 'แนะนำวิทยาลัย', icon: 'file' },
  { href: '/vbac_next/mou', label: 'ความร่วมมือ', sub: 'MOU', icon: 'hand' },
  { href: '/vbac_next/staff', label: 'บุคลากร', sub: 'ผู้บริหาร / อาจารย์', icon: 'team' },
  { href: '/vbac_next/news', label: 'ข่าวสาร', sub: 'กิจกรรม', icon: 'news' },
];

export default function QuickLinks() {
  return (
    <nav aria-label="ทางลัด" className="hm-quick">
      <ul>
        {LINKS.map((l) => (
          <li key={l.href}>
            <a href={l.href}>
              <span className="hm-quick-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={I[l.icon]} /></svg>
              </span>
              <strong>{l.label}</strong>
              <span>{l.sub}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
