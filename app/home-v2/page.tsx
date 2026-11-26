import { permanentRedirect } from 'next/navigation';

// หน้าทดลองเดิม — ตอนนี้กลายเป็นหน้าแรกแล้ว จึงพาไปหน้าแรก (ลบโฟลเดอร์ app/home-v2 ทิ้งได้)
export default function HomeV2() {
  permanentRedirect('/');
}
