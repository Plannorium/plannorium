'use client';
import { useState, type FormEvent } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import MeshBand from './MeshBand';

const destinations: Record<string, string> = { product: 'info@plannorium.com', partnership: 'info@plannorium.com', support: 'support@plannorium.com', careers: 'team@plannorium.com', general: 'info@plannorium.com' };
export default function InquiryContact() {
  const { t } = useLanguage();
  const topics = t('refresh.topics');
  const [topic, setTopic] = useState('product');
  const [draft, setDraft] = useState<{ href: string; recipient: string; body: string } | null>(null);
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const selected = topics.find(item => item.id === topic)!;
    const body = `${t('refresh.topic')}: ${selected.title}\n${t('refresh.name')}: ${data.get('name')}\n${t('refresh.email')}: ${data.get('email')}\n${t('refresh.organization')}: ${data.get('organization')}\n\n${data.get('message')}`;
    const recipient = destinations[topic];
    setDraft({ recipient, body, href: `mailto:${recipient}?subject=${encodeURIComponent(selected.title)}&body=${encodeURIComponent(body)}` });
  }
  return <MeshBand className="inquiry-section"><div id="contact" className="inquiry-anchor" />
    <div className="inquiry-intro"><h2>{t('refresh.contactTitle')}</h2><p>{t('refresh.contactBody')}</p></div>
    <div className="inquiry-layout"><fieldset className="inquiry-topics"><legend className="sr-only">{t('refresh.topic')}</legend>{topics.map(item => <label key={item.id}><input type="radio" name="inquiry-topic" value={item.id} checked={topic === item.id} onChange={() => {setTopic(item.id);setDraft(null);}} /><span><strong>{item.title}</strong><span>{item.desc}</span></span></label>)}</fieldset>
      <div><form onSubmit={prepare} className="inquiry-form" hidden={!!draft}>
        <label>{t('refresh.name')}<input name="name" autoComplete="name" required maxLength={120} /></label>
        <label>{t('refresh.email')}<input name="email" type="email" dir="ltr" autoComplete="email" required maxLength={200} /></label>
        <label className="inquiry-wide">{t('refresh.organization')}<input name="organization" autoComplete="organization" maxLength={200} /></label>
        <label className="inquiry-wide">{t('refresh.message')}<textarea name="message" required rows={4} maxLength={2500} /></label>
        <p className="inquiry-wide inquiry-notice">{t('refresh.emailNotice')}</p>
        <button type="submit" className="brand-link brand-link-primary brand-link-compact">{t('refresh.prepare')}<span aria-hidden="true">→</span></button>
      </form>{draft && <div className="inquiry-review" role="status"><h3>{t('refresh.ready')}</h3><p dir="ltr">{draft.recipient}</p><pre>{draft.body}</pre><a className="brand-link brand-link-primary brand-link-compact" href={draft.href}>{t('refresh.openEmail')}<span aria-hidden="true">↗</span></a><button onClick={() => setDraft(null)} className="quiet-text-link">{t('refresh.edit')}</button></div>}</div>
    </div>
  </MeshBand>;
}
