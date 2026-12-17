import ClientPage from './ClientPage';

export function generateStaticParams() {
  return [{ id: 'index', attemptId: 'index' }];
}

export default function Page() {
  return <ClientPage />;
}