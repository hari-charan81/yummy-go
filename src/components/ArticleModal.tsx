// ============================================================
// ArticleModal Component
// Accessible reader popup for the "Latest Food News" section.
// Displays sample educational articles without external links.
// ============================================================

import { useEffect } from 'react';
import { BookOpen, X } from 'lucide-react';
import { NewsArticle } from '../data/menuData';
import { FoodVisual } from './FoodVisual';

interface ArticleModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <button
        type="button"
        aria-label="Close article"
        onClick={onClose}
        className="absolute inset-0 bg-ink/50 backdrop-blur-[2px]"
      />
      <div className="animate-pop-in relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-line bg-canvas shadow-2xl">
        <div className="relative">
          <FoodVisual
            visual={article.visual}
            alt={article.title}
            className="h-56 w-full sm:h-64"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article modal"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ink shadow-md transition-colors hover:bg-orange-600 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-medium text-ink-muted">
            {article.category} · {article.dateLabel} · {article.readTime}
          </p>
          <h2
            id="article-modal-title"
            className="mt-2 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl"
          >
            {article.title}
          </h2>

          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-ink-muted">
            {article.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-cream p-4">
            <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-ink">Quick Takeaway</p>
              <p className="mt-0.5 text-sm text-ink-muted">{article.takeaway}</p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
            <span className="text-xs text-ink-muted">
              Educational sample article for exhibition demo.
            </span>
            <button
              type="button"
              onClick={onClose}
              className="h-10 shrink-0 rounded-full bg-orange-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
