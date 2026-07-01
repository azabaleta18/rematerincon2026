'use client';

import { useState, useEffect, useCallback } from 'react';
import type { View, Filter } from '@/lib/types';
import { lotes } from '@/data/lotes';

import SiteHeader from '@/components/SiteHeader';
import HeroSection from '@/components/HeroSection';
import InfoSection from '@/components/InfoSection';
import DestacadosSection from '@/components/DestacadosSection';
import CatalogoSection from '@/components/CatalogoSection';
import ParticiparSection from '@/components/ParticiparSection';
import UbicacionSection from '@/components/UbicacionSection';
import ContactoSection from '@/components/ContactoSection';
import HistoriaSection from '@/components/HistoriaSection';
import LoteFicha from '@/components/LoteFicha';
import SiteFooter from '@/components/SiteFooter';
import WhatsAppFloat from '@/components/WhatsAppFloat';

const FAV_KEY = 'rdf_favs';

export default function HomePage() {
  const [view, setView] = useState<View>('home');
  const [loteId, setLoteId] = useState<number | null>(null);
  const [filter, setFilter] = useState<Filter>('todos');
  const [favs, setFavs] = useState<number[]>([]);
  const [vw, setVw] = useState(1280);

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      if (Array.isArray(stored)) setFavs(stored);
    } catch {}
    setVw(window.innerWidth);
  }, []);

  // Track window width for responsive layouts
  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const saveFavs = (next: number[]) => {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(next)); } catch {}
  };

  const openLote = useCallback((id: number) => {
    setLoteId(id);
    setView('lote');
    window.scrollTo(0, 0);
  }, []);

  const goHome = useCallback(() => {
    setView('home');
    setLoteId(null);
    window.scrollTo(0, 0);
  }, []);

  const goSection = useCallback((id: string) => {
    setView('home');
    setLoteId(null);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) window.scrollTo({ top: el.offsetTop - 100, behavior: 'smooth' });
      })
    );
  }, []);

  const goCatalog = useCallback(() => goSection('catalogo'), [goSection]);

  const toggleFav = useCallback((id: number) => {
    setFavs((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveFavs(next);
      return next;
    });
  }, []);

  const isMobile = vw < 768;
  const isNarrow = vw < 980;

  const selectedLote = lotes.find((l) => l.id === loteId) ?? null;

  return (
    <div style={{ fontFamily: 'var(--font-ibm-sans)', color: '#26241E', background: '#EFE9DC', minHeight: '100vh' }}>
      <SiteHeader
        onGoHome={goHome}
        onGoSection={goSection}
        showNav={!isNarrow}
      />

      {view === 'home' && (
        <main>
          <HeroSection onGoCatalog={goCatalog} isMobile={isMobile} />
          <InfoSection />
          <DestacadosSection lotes={lotes} onOpen={openLote} />
          <CatalogoSection
            lotes={lotes}
            filter={filter}
            favs={favs}
            onSetFilter={setFilter}
            onOpen={openLote}
            onToggleFav={toggleFav}
          />
          <ParticiparSection isMobile={isMobile} />
          <UbicacionSection isMobile={isMobile} />
          <ContactoSection isMobile={isMobile} />
          <HistoriaSection />
        </main>
      )}

      {view === 'lote' && selectedLote && (
        <LoteFicha
          lote={selectedLote}
          onGoCatalog={goCatalog}
          isMobile={isMobile}
        />
      )}

      <SiteFooter onGoCatalog={goCatalog} isMobile={isMobile} />
      <WhatsAppFloat />
    </div>
  );
}
