import { Activity, ArrowRight, BookOpen, CalendarDays, PackageCheck, Target } from 'lucide-react';
import Image from 'next/image';
import { weeklyProgress } from '../../lib/dashboard.mjs';
import { starterPhotos } from '../../lib/starter.mjs';

export function ProductArt({ product, t }) {
  const image = starterPhotos[product.image];
  return image ? <figure className="product-art">
    <Image src={'/api/product-art/' + product.image} alt={t('illustration') + ' – ' + product.name} width={420} height={420} unoptimized />
  </figure> : null;
}

export default function Overview({ data, today, t, date, num, navigate }) {
  const week = weeklyProgress(data.entries, today);
  const target = data.goal?.weeklyTarget ?? 4;
  const best = week.completed >= target;
  const hasStarter = data.goal?.starter || data.entries.some(entry=>entry.starter) || data.products.some(product=>product.starter);
  return <div className="dashboard">
    {hasStarter ? <p className="starter-intro"><strong className="starter-tag">{t('starterData')}</strong> {t('starterInfo')}</p> : null}
    <div className="dashboard-highlights">
      <article className="panel goal-panel">
        <div className="panel-title"><Target size={21} aria-hidden="true" /><h2>{t('goal')}</h2></div>
        <p className="goal-heading">{data.goal?.text || t('goalEmpty')}</p>
        {data.goal ? <div className="goal-meter">
          <div><span>{t('weeklyTarget')}</span><strong>{num(week.completed)} / {num(target)}</strong></div>
          <progress value={Math.min(week.completed,target)} max={target} aria-label={t('weeklyTarget')} />
          <p>{t(best ? 'targetMet' : 'targetOngoing')}</p>
        </div> : null}
      </article>
      <article className="panel summary-metrics">
        <div><BookOpen size={20} aria-hidden="true" /><p>{t('weekCheckins')}</p><strong>{num(week.completed)}</strong></div>
        <div><Activity size={20} aria-hidden="true" /><p>{t('averageEnergy')}</p><strong>{week.average === null ? '—' : num(week.average)}{week.average === null ? null : <small> / {num(5)}</small>}</strong></div>
        <div><PackageCheck size={20} aria-hidden="true" /><p>{t('tracked')}</p><strong>{num(data.products.length)}</strong></div>
      </article>
    </div>
    <section className="panel dashboard-chart">
      <div className="dashboard-section-title"><div className="panel-title"><CalendarDays size={21} aria-hidden="true" /><h2>{t('energyTrend')}</h2></div><span>{t('lastSeven')}</span></div>
      {week.completed ? <ol className="week-chart">{week.days.map(day => <li key={day.date} className={day.energy === null ? 'missed' : ''}>
        <strong aria-label={day.energy === null ? t('dayMissing') : t('energy'+day.energy)}>{day.energy === null ? '—' : num(day.energy)}</strong>
        <div aria-hidden="true" className="week-bar"><span style={{ '--score': day.energy ?? 0 }} /></div>
        <time dateTime={day.date}>{date(day.date,false)}</time>
      </li>)}</ol> : <div className="dashboard-empty"><p>{t('chartEmpty')}</p><button type="button" className="text-link" onClick={() => navigate('journal')}>{t('startCheck')}</button></div>}
    </section>
    <section className="panel dashboard-products">
      <div className="dashboard-section-title">
        <div className="panel-title"><PackageCheck size={21} aria-hidden="true" /><h2>{t('productProgress')}</h2></div>
        <button className="text-link" type="button" onClick={() => navigate('products')}>{t('viewProducts')} <ArrowRight size={16} aria-hidden="true" /></button>
      </div>
      {data.products.length ? <ul className="dashboard-product-list">{data.products.slice(0,3).map(product => <li key={product.id}>
        <ProductArt product={product} t={t} />
        <div className="product-body">
          <h3>{product.name}</h3><p>{t(product.category)} / {date(product.started,false)}</p>
          <div className="product-flags"><span className="product-state" data-state={product.status ?? 'tracking'}>{t(product.status ?? 'tracking')}</span>{product.starter ? <small className="starter-tag">{t('starterData')}</small> : null}</div>
          {product.goal ? <p className="product-detail">{product.goal}</p> : null}
          {product.experience ? <p className="product-experience">{product.experience}</p> : null}
        </div>
      </li>)}</ul> : <p className="dashboard-empty">{t('noProducts')}</p>}
    </section>
    <section className="panel dashboard-journal">
      <div className="dashboard-section-title">
        <div className="panel-title"><BookOpen size={21} aria-hidden="true" /><h2>{t('recentJournal')}</h2></div>
        <button className="text-link" type="button" onClick={() => navigate('journal')}>{t('showJournal')} <ArrowRight size={16} aria-hidden="true" /></button>
      </div>
      {data.entries.length ? <ol className="dashboard-entry-list">{data.entries.slice(0,5).map(entry => <li key={entry.date}>
        <time dateTime={entry.date}>{date(entry.date)}</time>
        <div><div className="entry-facts"><strong>{t('energy'+entry.energy)}</strong>{entry.starter ? <small className="starter-tag">{t('starterData')}</small> : null}</div>
          {entry.note ? <p>{entry.note}</p> : null}</div>
      </li>)}</ol> : <p className="dashboard-empty">{t('noEntries')}</p>}
    </section>
  </div>;
}

