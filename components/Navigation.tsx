import Link from 'next/link';
// import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { generateAnchor } from '@/utils/anchors';

interface NavigationProps {
  theme: string;
  setTheme: (theme: string) => void;
}

export default function Navigation({ theme, setTheme }: NavigationProps) {
  const { t, language, setLanguage } = useLanguage();

  return (
    <nav
      className="
        fixed top-0 left-0 right-0 z-50
        backdrop-blur-xl
        bg-white/70 dark:bg-black/60
        border-b border-black/5 dark:border-white/10
        transition-colors duration-300
      "
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex h-20 items-center justify-between">

          {/* Brand */}
          <Link href="/" className="flex items-center">
            <img
              src={"/Plannorium.png"}
              alt="Plannorium"
              className="h-10 md:h-12 w-auto"
            />
          </Link>

          {/* Navigation */}
          <div className="flex items-center gap-6">

            {/* Links */}
            <div className="hidden md:flex items-center gap-6">
              {t('navigation.links').map((link: string, index: number) => (
                <Link
                  key={index}
                  href={`#${generateAnchor(link)}`}
                  className="
                    text-sm
                    text-neutral-600 dark:text-neutral-300
                    hover:text-neutral-900 dark:hover:text-white
                    transition-colors
                  "
                >
                  {link}
                </Link>
              ))}
            </div>

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="
                text-xs
                px-3 py-1.5
                rounded-full
                border
                border-neutral-300 dark:border-neutral-700
                text-neutral-700 dark:text-neutral-300
                hover:bg-neutral-100 dark:hover:bg-neutral-800
                transition-all hover:scale-105 hover:cursor-pointer
              "
            >
              {language === 'en' ? 'العربية' : 'English'}
            </button>

            {/* Theme Toggle */}
            {/* <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="
                h-9 w-9
                flex items-center justify-center
                rounded-full
                border
                border-neutral-300 dark:border-neutral-700
                text-neutral-700 dark:text-neutral-300
                hover:bg-neutral-100 dark:hover:bg-neutral-800
                transition-all
              "
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button> */}

            {/* Primary CTA */}
            <Link
              href="#products"
              className="
                hidden sm:inline-flex cursor-pointer
                items-center
                px-4 py-2
                rounded-full
                text-sm font-medium
                bg-blue-600 text-white
                hover:bg-blue-500
                transition-colors
              "
            >
              {t('navigation.cta')}
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
}
