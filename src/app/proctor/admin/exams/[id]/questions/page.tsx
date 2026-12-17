import ClientPage from './ClientPage';

export function generateStaticParams() {
  return [{ id: 'index' }];
}

export default function Page() {
  return <ClientPage />;
}