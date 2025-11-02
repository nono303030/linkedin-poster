import Link from 'next/link';
import { Sparkles, ArrowLeft } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';

interface NavBarProps {
  title?: string;
  backLink?: string;
  backLabel?: string;
  rightLink?: string;
  rightLabel?: string;
}

export function NavBar({ 
  title = 'LinkedIn Architect',
  backLink,
  backLabel = 'Retour',
  rightLink,
  rightLabel
}: NavBarProps) {
  return (
    <nav className="border-b border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {backLink ? (
            <Link 
              href={backLink} 
              className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>{backLabel}</span>
            </Link>
          ) : (
            <div className="w-20" />
          )}
          
          <div className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span className="text-xl font-bold text-slate-900 dark:text-white">{title}</span>
          </div>
          
          <div className="flex items-center space-x-4">
            {rightLink && rightLabel && (
              <Link
                href={rightLink}
                className="text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {rightLabel}
              </Link>
            )}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
