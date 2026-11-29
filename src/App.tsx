/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { CatalogView } from './components/CatalogView';
import { Header } from './components/Header';
import { ToolRunnerView } from './components/ToolRunnerView';
import { DEFAULT_CATEGORIES } from './data/categories';
import { DEFAULT_TOOLS } from './data/toolsRegistry';
import type { AppView, ToolItem } from './types/tool';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('catalog');
  const [activeToolId, setActiveToolId] = useState<string | null>(null);

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#tool=')) {
        const slug = decodeURIComponent(hash.slice('#tool='.length));
        const found = DEFAULT_TOOLS.find((t) => t.slug === slug || t.id === slug);
        if (found) {
          setActiveToolId(found.id);
          setCurrentView('runner');
          return;
        }
      }
      setCurrentView('catalog');
      setActiveToolId(null);
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const activeTool = useMemo(
    () => DEFAULT_TOOLS.find((t) => t.id === activeToolId) ?? null,
    [activeToolId],
  );

  const navigateCatalog = () => {
    setCurrentView('catalog');
    setActiveToolId(null);
    window.history.replaceState(null, '', '#');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTool = (tool: ToolItem) => {
    setActiveToolId(tool.id);
    setCurrentView('runner');
    window.history.replaceState(null, '', `#tool=${encodeURIComponent(tool.slug)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F2EBE6] text-[#3E2723]">
      <Header currentView={currentView} onNavigateCatalog={navigateCatalog} />

      <main className="flex-1">
        {currentView === 'catalog' && (
          <CatalogView
            categories={DEFAULT_CATEGORIES}
            tools={DEFAULT_TOOLS}
            onOpenTool={handleOpenTool}
          />
        )}

        {currentView === 'runner' && activeTool && (
          <ToolRunnerView
            tool={activeTool}
            category={DEFAULT_CATEGORIES.find((c) => c.id === activeTool.categoryId)}
            onBack={navigateCatalog}
          />
        )}
      </main>

      <footer className="border-t border-[#d7c3ae] bg-[#E8D9C5]/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-center text-xs text-[#6D4C41] sm:flex-row sm:text-left">
          <p>
            Створено для освітніх цілей · Усі інструменти працюють безпосередньо у браузері.
          </p>
          <p>Володимир Неумитий, учитель Звенигородського ліцею №1</p>
        </div>
      </footer>
    </div>
  );
}
