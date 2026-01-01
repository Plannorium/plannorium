// components/Footer.tsx
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { generateAnchor } from '@/utils/anchors';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const copyrightText = `© ${currentYear} ${t('footer.copyright')}`;

  return (
    <footer className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-black dark:via-slate-900 dark:to-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.05),transparent_50%)] pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <img
              src="/logo.png"
              alt="Plannorium"
              className="h-20 mb-2"
            />
            <h2 className="sr-only">Plannorium</h2>
            <p className="text-lg text-slate-300 leading-relaxed">{t('footer.tagline')}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-6 text-white">{t('footer.contact')}</h2>
            <div className="space-y-3">
              <p className="text-slate-300 hover:text-white transition-colors">{t('footer.email')}</p>
              <p className="text-slate-300">{t('footer.location')}</p>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-6 text-white">{t('footer.linksTitle')}</h2>
            <div className="flex flex-col space-y-3">
              {t('footer.links').map((link: string, index: number) => (
                <Link key={index} href={`#${generateAnchor(link)}`} className="text-slate-300 hover:text-white hover:translate-x-2 transition-all duration-300">
                  {link}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">{copyrightText}</p>
            <div className="flex flex-wrap gap-6">
              <Link href="https://www.instagram.com/plannorium/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white text-sm transition-colors">Instagram</Link>
              <Link href="https://www.linkedin.com/company/plannorium/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white text-sm transition-colors">LinkedIn</Link>
              <Link href="https://x.com/plannorium" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white text-sm transition-colors">X</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}