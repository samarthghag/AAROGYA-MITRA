import Link from 'next/link';
import { Sprout } from 'lucide-react';

export function Brand({ href = '/' }) {
  return <Link className="brand" href={href}><span className="brand-icon"><Sprout size={22} aria-hidden="true" /></span><span>Aarogya Mitra<small lang="mr">आरोग्यमित्र</small></span></Link>;
}

export function Language({ mr, path = '/' }) {
  const translated = path + (path.includes('?') ? '&' : '?') + 'lang=mr';
  return <Link className="language" href={mr ? path : translated} lang={mr ? 'en' : 'mr'}>{mr ? 'English' : 'मराठी'}</Link>;
}

