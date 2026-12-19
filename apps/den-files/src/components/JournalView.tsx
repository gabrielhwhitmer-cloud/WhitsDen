import React, { useState } from 'react';
import { JournalArticle } from '../types';
import { BookOpen, Calendar, Clock, User, Tag, ArrowRight, X, Bookmark, BookmarkCheck } from 'lucide-react';

interface JournalViewProps {
  articles: JournalArticle[];
}

export const JournalView: React.FC<JournalViewProps> = ({ articles }) => {
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  const categories = ['All', 'Kits & Gear', 'Family & Travel', 'Craftsmanship'];

  const toggleBookmark = (id: string) => {
    if (bookmarkedIds.includes(id)) {
      setBookmarkedIds(bookmarkedIds.filter((b) => b !== id));
    } else {
      setBookmarkedIds([...bookmarkedIds, id]);
    }
  };

  const filteredArticles = articles.filter((art) => {
    if (activeCategory === 'All') return true;
    return art.category === activeCategory;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-stone-900 rounded-3xl p-6 sm:p-10 border border-stone-800 relative overflow-hidden shadow-lg">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-mono-code">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>THE DEN CHRONICLES & WORKBENCH NOTES</span>
          </div>

          <h1 className="font-serif-heading text-3xl sm:text-4xl font-bold text-stone-100">
            Journal & Field Notes
          </h1>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            Essays on making, gear philosophies, and timeless family traditions from the workbench at Whit’s Den, nestled in the Blue Ridge backcountry of North Georgia.
          </p>

          {/* Category Filters */}
          <div className="pt-2 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-amber-600 text-stone-950 font-bold shadow'
                    : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredArticles.map((article) => {
          const isBookmarked = bookmarkedIds.includes(article.id);
          return (
            <article
              key={article.id}
              className="group rounded-3xl bg-stone-900/80 border border-stone-800 hover:border-amber-700/50 p-6 sm:p-7 shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-stone-400 font-mono-code">
                  <span className="text-amber-400">{article.category}</span>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                    <button
                      onClick={() => toggleBookmark(article.id)}
                      className="text-stone-400 hover:text-amber-300 transition-colors"
                      title="Bookmark Article"
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4 h-4 text-amber-400" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <h3 className="font-serif-heading text-xl font-bold text-stone-100 group-hover:text-amber-200 transition-colors leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {article.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-stone-950 text-stone-400 border border-stone-800"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-stone-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-stone-400">
                  <User className="w-3 h-3 text-amber-400" />
                  <span>{article.author}</span>
                </div>

                <button
                  onClick={() => setSelectedArticle(article)}
                  className="flex items-center gap-1 font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Full Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-stone-900 rounded-3xl border border-amber-900/60 shadow-2xl p-6 sm:p-10 space-y-6">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono-code text-amber-400">
                <span>{selectedArticle.category}</span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-stone-100">
                {selectedArticle.title}
              </h2>

              <div className="flex items-center gap-2 text-xs text-stone-400">
                <User className="w-3.5 h-3.5 text-amber-400" />
                <span>By {selectedArticle.author} (whitsden.com)</span>
              </div>
            </div>

            <div className="border-t border-stone-800 pt-4 space-y-4 text-sm text-stone-200 leading-relaxed font-sans">
              {selectedArticle.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap gap-1.5">
                {selectedArticle.tags.map((tag, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-stone-950 text-amber-300 font-mono-code">
                    #{tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold"
              >
                Close Dispatch
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
