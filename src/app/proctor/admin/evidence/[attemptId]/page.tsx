import ClientPage from './ClientPage';

export function generateStaticParams() {
  return [{ attemptId: 'index' }];
}

export default function Page() {
  return <ClientPage />;
}