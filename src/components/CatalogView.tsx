import { ArrowRight, FolderOpen, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ToolCategory, ToolItem } from '../types/tool';

interface CatalogViewProps {
  categories: ToolCategory[];
  tools: ToolItem[];
  onOpenTool: (tool: ToolItem) => void;
}

export function CatalogView({ categories, tools, onOpenTool }: CatalogViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [bannerLoadFailed, setBannerLoadFailed] = useState(false);

  const categoryMap = useMemo(() => {
    const map = new Map<string, ToolCategory>();
    categories.forEach((c) => map.set(c.id, c));
    return map;
  }, [categories]);

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categories
      .filter((cat) => activeCategory === 'all' || cat.id === activeCategory)
      .map((cat) => {
        const matchingTools = tools.filter((tool) => {
          if (tool.categoryId !== cat.id) return false;
          if (!q) return true;
          const haystack = `${tool.title} ${tool.description} ${tool.topicLabel} ${cat.title}`.toLowerCase();
          return haystack.includes(q);
        });
        return { category: cat, tools: matchingTools };
      })
      .filter((section) => section.tools.length > 0);
  }, [categories, tools, searchQuery, activeCategory]);

  const totalVisible = useMemo(
    () => filteredSections.reduce((sum, s) => sum + s.tools.length, 0),
    [filteredSections],
  );

  return (
    <div>
      <section className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#3E2723] to-[#261613] px-6 pt-14 pb-20 text-center">
        {!bannerLoadFailed && (
          <img
            src="./assets/aistudio/banner_e5b2e816.png"
            alt="Тематичний банер: античні колони, історичний сувій, компас та терези правосуддя"
            referrerPolicy="no-referrer"
            onError={() => setBannerLoadFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(rgba(38, 22, 19, 0.58), rgba(38, 22, 19, 0.72))',
          }}
        />

        <div className="relative z-10 mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#FBF6F1] drop-shadow-sm sm:text-4xl">
            Каталог цифрових інструментів
          </h1>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 mb-4 h-[3px] w-24 rounded-full bg-[#C69C6D]"
          />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#E8D9C5] drop-shadow-sm sm:text-lg">
            Інтерактивні матеріали, тренажери та дидактичні ігри для уроків історії,
            правознавства та громадянської освіти
          </p>
        </div>
      </section>

      <section className="relative z-20 mx-auto -mt-7 max-w-6xl px-6 pb-12">
        <div className="rounded-xl border border-[#d7c3ae] bg-[#E8D9C5] p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6D4C41]"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Пошук за назвою, описом або темою..."
                aria-label="Пошук інструменту"
                className="w-full rounded-lg border border-[#d7c3ae] bg-[#F2EBE6] py-2.5 pr-4 pl-10 text-sm text-[#3E2723] placeholder:text-[#6D4C41] focus:border-[#A0522D] focus:bg-[#FBF6F1] focus:outline-none"
              />
            </div>

            <div
              role="group"
              aria-label="Фільтр за папками"
              className="flex items-center gap-1.5 overflow-x-auto rounded-lg bg-[#F2EBE6] p-1"
            >
              <button
                type="button"
                aria-pressed={activeCategory === 'all'}
                onClick={() => setActiveCategory('all')}
                className={`shrink-0 cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeCategory === 'all'
                    ? 'bg-[#A0522D] text-[#F2EBE6]'
                    : 'text-[#3E2723] hover:bg-[#E8D9C5]/70'
                }`}
              >
                Усі папки
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    activeCategory === cat.id
                      ? 'bg-[#A0522D] text-[#F2EBE6]'
                      : 'text-[#3E2723] hover:bg-[#E8D9C5]/70'
                  }`}
                >
                  {cat.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div
            aria-live="polite"
            className="mt-3 flex items-center justify-between border-t border-[#d7c3ae] pt-3 text-xs text-[#6D4C41]"
          >
            <span className="tabular-nums">
              Показано інструментів:{' '}
              <strong className="font-semibold text-[#3E2723]">{totalVisible}</strong> з{' '}
              {tools.length}
            </span>
            {(searchQuery || activeCategory !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="cursor-pointer font-semibold text-[#A0522D] hover:underline"
              >
                Скинути фільтри
              </button>
            )}
          </div>
        </div>

        <div className="mt-10 space-y-12">
          {filteredSections.length === 0 ? (
            <div className="rounded-xl border border-[#d7c3ae] bg-[#E8D9C5] px-6 py-12 text-center">
              <p className="text-base font-medium text-[#3E2723]">
                За вашим запитом інструментів не знайдено.
              </p>
              <p className="mt-1 text-sm text-[#6D4C41]">
                Спробуйте змінити ключове слово або оберіть вкладку «Усі папки».
              </p>
            </div>
          ) : (
            filteredSections.map(({ category, tools: sectionTools }) => (
              <section key={category.id} aria-labelledby={`cat-${category.id}`}>
                <div className="mb-5 border-b-2 border-[#C69C6D] pb-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#6D4C41]">
                    <FolderOpen className="h-3.5 w-3.5 text-[#A0522D]" aria-hidden="true" />
                    <span>Папка</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{sectionTools.length} інструм.</span>
                  </div>
                  <h2
                    id={`cat-${category.id}`}
                    className="font-display mt-1 text-2xl font-bold text-[#3E2723]"
                  >
                    {category.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {sectionTools.map((tool) => {
                    const catInfo = categoryMap.get(tool.categoryId);
                    return (
                      <article
                        key={tool.id}
                        className="flex flex-col justify-between rounded-xl border border-[#d7c3ae] bg-[#E8D9C5] p-6 transition-colors hover:border-[#C69C6D]"
                      >
                        <div>
                          <div className="mb-2 flex items-center gap-2 text-xs text-[#6D4C41]">
                            <span>{catInfo?.shortLabel ?? 'Інструмент'}</span>
                            <span aria-hidden="true">·</span>
                            <span>{tool.topicLabel}</span>
                          </div>

                          <h3 className="text-lg font-semibold leading-snug text-[#3E2723]">
                            <button
                              type="button"
                              onClick={() => onOpenTool(tool)}
                              className="cursor-pointer text-left transition-colors hover:text-[#A0522D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A0522D]"
                            >
                              {tool.title}
                            </button>
                          </h3>

                          <p className="mt-2 text-sm leading-relaxed text-[#6D4C41]">
                            {tool.description}
                          </p>
                        </div>

                        <div className="mt-6 border-t border-[#d7c3ae] pt-4">
                          <button
                            type="button"
                            onClick={() => onOpenTool(tool)}
                            className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#A0522D] px-4 py-2.5 text-sm font-semibold text-[#F2EBE6] transition-colors hover:bg-[#7f3f20]"
                          >
                            <span>Відкрити інструмент</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
