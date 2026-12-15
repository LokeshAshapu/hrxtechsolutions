import { redirect } from 'next/navigation';

export default function AdminDashboardRedirectPage() {
  redirect('/proctor/admin/monitoring');
}
