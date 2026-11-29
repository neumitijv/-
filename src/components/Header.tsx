import type { AppView } from '../types/tool';

interface HeaderProps {
  currentView: AppView;
  onNavigateCatalog: () => void;
}

export function Header({ currentView, onNavigateCatalog }: HeaderProps) {
  return (
    <header className="border-b border-[#5D4037] bg-[#3E2723] text-[#F2EBE6]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        <button
          type="button"
          onClick={onNavigateCatalog}
          className="font-display shrink-0 cursor-pointer text-lg font-bold tracking-tight whitespace-nowrap text-[#FBF6F1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69C6D]"
        >
          Інструментарій вчителя
        </button>

        {currentView === 'runner' && (
          <button
            type="button"
            onClick={onNavigateCatalog}
            className="shrink-0 cursor-pointer border-b-2 border-transparent py-1 text-sm font-medium whitespace-nowrap text-[#E8D9C5] transition-colors hover:border-[#C69C6D] hover:text-[#FBF6F1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69C6D]"
          >
            Каталог інструментів
          </button>
        )}
      </div>
    </header>
  );
}
