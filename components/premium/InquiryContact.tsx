'use client';

import { useState, type FormEvent } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import MeshBand from './MeshBand';

const destinations: Record<string, string> = {
  product: 'info@plannorium.com',
  partnership: 'info@plannorium.com',
  support: 'support@plannorium.com',
  careers: 'team@plannorium.com',
  general: 'info@plannorium.com',
};

export default function InquiryContact() {
  const { t } = useLanguage();
  const topics = t('refresh.topics');
  const [topic, setTopic] = useState('product');
  const [draft, setDraft] = useState<{ href: string; recipient: string; body: string } | null>(null);

  const isOrgTopic = topic === 'product' || topic === 'partnership';

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const selected = topics.find((item) => item.id === topic) || topics[0];

    let nameValue = '';
    let orgLine = '';

    if (isOrgTopic) {
      nameValue = (data.get('name') as string)?.trim() || '';
      const org = (data.get('organization') as string)?.trim() || '';
      orgLine = `${t('refresh.organization')}: ${org}\n`;
    } else {
      const first = (data.get('firstName') as string)?.trim() || '';
      const last = (data.get('lastName') as string)?.trim() || '';
      nameValue = `${first} ${last}`.trim();
    }

    const email = (data.get('email') as string)?.trim() || '';
    const message = (data.get('message') as string)?.trim() || '';

    const body = `${t('refresh.topic')}: ${selected.title}\n${t('refresh.name')}: ${nameValue}\n${orgLine}${t('refresh.email')}: ${email}\n\n${message}`;
    const recipient = destinations[topic] || 'info@plannorium.com';

    setDraft({
      recipient,
      body,
      href: `mailto:${recipient}?subject=${encodeURIComponent(selected.title)}&body=${encodeURIComponent(body)}`,
    });
  }

  return (
    <MeshBand className="inquiry-section">
      <div id="contact" className="inquiry-anchor" />
      <div className="inquiry-intro">
        <h2>{t('refresh.contactTitle')}</h2>
        <p>{t('refresh.contactBody')}</p>
      </div>

      <div className="inquiry-layout">
        <fieldset className="inquiry-topics">
          <legend className="sr-only">{t('refresh.topic')}</legend>
          {topics.map((item) => (
            <label key={item.id}>
              <input
                type="radio"
                name="inquiry-topic"
                value={item.id}
                checked={topic === item.id}
                onChange={() => {
                  setTopic(item.id);
                  setDraft(null);
                }}
              />
              <span>
                <strong>{item.title}</strong>
                <span>{item.desc}</span>
              </span>
            </label>
          ))}
        </fieldset>

        <div>
          <form
            key={isOrgTopic ? 'org' : 'personal'}
            onSubmit={prepare}
            className="inquiry-form"
            hidden={!!draft}
          >
            {isOrgTopic ? (
              <>
                <label>
                  {t('refresh.name')}
                  <input name="name" autoComplete="name" required maxLength={120} />
                </label>
                <label>
                  {t('refresh.email')}
                  <input
                    name="email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    required
                    maxLength={200}
                  />
                </label>
                <label className="inquiry-wide">
                  {t('refresh.organization')}
                  <input
                    name="organization"
                    autoComplete="organization"
                    required
                    maxLength={200}
                  />
                </label>
              </>
            ) : (
              <>
                <label>
                  {t('refresh.firstName')}
                  <input
                    name="firstName"
                    autoComplete="given-name"
                    required
                    maxLength={60}
                  />
                </label>
                <label>
                  {t('refresh.lastName')}
                  <input
                    name="lastName"
                    autoComplete="family-name"
                    required
                    maxLength={60}
                  />
                </label>
                <label className="inquiry-wide">
                  {t('refresh.email')}
                  <input
                    name="email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    required
                    maxLength={200}
                  />
                </label>
              </>
            )}

            <label className="inquiry-wide">
              {t('refresh.message')}
              <textarea name="message" required rows={4} maxLength={2500} />
            </label>

            <p className="inquiry-wide inquiry-notice">{t('refresh.emailNotice')}</p>

            <button
              type="submit"
              className="brand-link brand-link-primary brand-link-compact"
            >
              {t('refresh.prepare')}
              <span aria-hidden="true">→</span>
            </button>
          </form>

          {draft && (
            <div className="inquiry-review" role="status">
              <h3>{t('refresh.ready')}</h3>
              <p dir="ltr">{draft.recipient}</p>
              <pre>{draft.body}</pre>
              <a
                className="brand-link brand-link-primary brand-link-compact"
                href={draft.href}
              >
                {t('refresh.openEmail')}
                <span aria-hidden="true">↗</span>
              </a>
              <button onClick={() => setDraft(null)} className="quiet-text-link">
                {t('refresh.edit')}
              </button>
            </div>
          )}
        </div>
      </div>
    </MeshBand>
  );
}
