import { AppView } from '../types';

interface AppHeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenAccount: () => void;
  onOpenMenu: () => void;
}

export function AppHeader({
  currentView,
  onNavigate,
  onOpenAccount,
  onOpenMenu,
}: AppHeaderProps) {
  const navItems: { view: AppView; label: string }[] = [
    { view: 'home', label: 'Centres' },
    { view: 'formula-lab', label: 'Formula Lab' },
    { view: 'mock-exams', label: 'Mock Exams' },
    { view: 'planner', label: 'Planner' },
  ];

  return (
    <header className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-b border-light-outline-variant dark:border-dark-outline-variant sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg h-14 flex items-center justify-between gap-4 md:gap-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-gutter-sm text-light-on-surface dark:text-dark-on-surface no-underline text-left shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
        >
          <span className="w-7 h-7 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary inline-flex items-center justify-center font-headline text-title-md shrink-0">
            S
          </span>
          <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap shrink-0">
            SRM AI Engg.
          </span>
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-body-md font-medium"
        >
          {navItems.map((item) => {
            const active =
              currentView === item.view ||
              (item.view === 'home' && currentView === 'subject');
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  active
                    ? 'border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary font-semibold'
                    : 'border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-xs shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('tutor')}
            aria-label="Ask AI Tutor"
            title="Ask AI Tutor"
            className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
              currentView === 'tutor'
                ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              auto_awesome
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Student account"
            title="Student account"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              account_circle
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            title="Open menu"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              menu
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
