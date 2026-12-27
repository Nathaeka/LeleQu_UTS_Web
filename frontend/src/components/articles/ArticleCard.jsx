import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, User } from 'lucide-react';

export const ArticleCard = ({ article, onSelect }) => {
  const handleClick = (e) => {
    if (onSelect) {
      e.preventDefault();
      onSelect(article);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="h-full"
    >
      <Link
        to={`/articles/${article.slug}`}
        onClick={handleClick}
        className="group bg-white rounded-2xl border border-neutral-200 hover:border-[#78B98B] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col h-full focus:outline-none focus:ring-2 focus:ring-[#1B6044]"
        aria-label={`Baca artikel: ${article.title}`}
      >
      <div className="relative aspect-16/10 overflow-hidden bg-[#F3F5F4] border-b border-[#D8DFDC]">
        <img
          src={article.thumbnail}
          alt={article.title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
          onError={(e) => {
            e.target.src = '/assets/foto/kolam_lele_8e878a5c.jpeg';
          }}
        />
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#1B6044]">
              {article.category}
            </span>
            <span className="text-[#52605C]">{article.published_at}</span>
          </div>

          <h3 className="text-base font-bold text-[#202923] group-hover:text-[#1B6044] transition-colors line-clamp-2 leading-snug">
            {article.title}
          </h3>

          <p className="text-sm text-[#52605C] line-clamp-3 leading-relaxed">
            {article.content}
          </p>
        </div>

        <div className="pt-3 border-t border-[#D8DFDC] flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-[#52605C]">
            <User className="w-3.5 h-3.5 text-[#1B6044]" />
            <span className="truncate max-w-[150px]">{article.author}</span>
          </div>

          <span className="font-semibold text-[#1B6044] group-hover:text-[#123F2E] transition-colors">
            Baca selengkapnya
          </span>
        </div>
      </div>
      </Link>
    </motion.div>
  );
};
