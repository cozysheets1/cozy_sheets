import { Blog } from '../types.ts';
import { Calendar, ArrowRight } from 'lucide-react';

interface BlogCardProps {
  key?: string;
  blog: Blog;
  onSelect: (slug: string) => void;
}

export default function BlogCard({ blog, onSelect }: BlogCardProps) {
  // Strip markdown tags to show plain text excerpt
  const getExcerpt = (text: string) => {
    const plain = text
      .replace(/[#*`_\[\]()]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return plain.length > 120 ? `${plain.slice(0, 115)}...` : plain;
  };

  return (
    <article 
      onClick={() => onSelect(blog.slug)}
      className="group bg-white border border-gray-100 hover:border-slate-200 rounded-md overflow-hidden transition-all duration-150 cursor-pointer flex flex-col md:flex-row h-full md:h-28 shadow-xs"
    >
      <div className="w-full md:w-40 h-28 md:h-full bg-slate-50 flex-none overflow-hidden relative border-r border-gray-100">
        <img
          src={blog.featuredImage}
          alt={blog.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover group-hover:scale-103 transition-transform duration-200"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80";
          }}
        />
        <span className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-md text-[8.5px] font-semibold text-white px-1.5 py-0.5 rounded font-mono">
          {blog.category}
        </span>
      </div>

      <div className="p-3.5 flex-1 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-center gap-1.5 text-[9.5px] font-mono text-slate-400">
            <Calendar className="h-3 w-3" />
            <span>{blog.createdAt}</span>
          </div>

          <h3 className="font-display font-bold text-xs text-slate-900 leading-snug group-hover:text-blue-600 transition-colors mt-1 truncate">
            {blog.title}
          </h3>

          <p className="text-[11px] text-slate-500 leading-normal line-clamp-1 mt-1 font-sans">
            {getExcerpt(blog.content)}
          </p>
        </div>

        <div className="flex items-center gap-1 text-[10.5px] font-mono font-bold text-blue-600 group-hover:text-blue-700 transition-colors">
          <span>Read Full Article</span>
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>
    </article>
  );
}
