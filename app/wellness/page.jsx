import { redirect } from 'next/navigation';
import Workspace from './workspace';

export const metadata = { title: 'Journal', robots: { index: false, follow: false } };

export default async function Wellness({ searchParams }) {
  const params = await searchParams;
  const mr = params.lang === 'mr';
  if (params.sample !== undefined) redirect(mr ? '/wellness?lang=mr' : '/wellness');
  return <Workspace mr={mr} />;
}

