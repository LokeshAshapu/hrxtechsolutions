import { redirect } from 'next/navigation';

export default function AdminIndexPage() {
  redirect('/proctor/admin/monitoring');
}
