import { useEffect, useState } from 'react';
import { ContactAndFooter } from './components/ContactAndFooter';
import { CuisineAndMenuSection } from './components/CuisineAndMenuSection';
import { ExperienceSection } from './components/ExperienceSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { UniversSection } from './components/UniversSection';
import { COPY, type Language } from './utils/i18n';

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const copy = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = copy.metaTitle;
  }, [lang, copy.metaTitle]);

  return (
    <div className="min-h-screen bg-[#101010] text-[#F3EEE7]">
      <Navbar lang={lang} onToggleLang={setLang} copy={copy.nav} />
      <main>
        <HeroSection copy={copy.hero} />
        <UniversSection copy={copy.univers} />
        <CuisineAndMenuSection cuisineCopy={copy.cuisine} menuCopy={copy.menu} />
        <ExperienceSection copy={copy.experience} />
        <GallerySection lang={lang} copy={copy.gallery} />
        <ContactAndFooter
          lang={lang}
          contactCopy={copy.contact}
          navCopy={copy.nav}
          footerCopy={copy.footer}
        />
      </main>
    </div>
  );
}
