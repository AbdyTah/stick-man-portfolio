
import React from 'react';
import { Play, ExternalLink } from 'lucide-react';
import { VideoWork } from '../types';

const works: VideoWork[] = [
  {
    id: '1',
    title: 'The Future of AI Engineering',
    category: 'YouTube',
    thumbnail: 'https://picsum.photos/seed/vid1/800/450',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    id: '2',
    title: 'Mastering Retention Hooks',
    category: 'Shorts',
    thumbnail: 'https://picsum.photos/seed/vid2/450/800',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    id: '3',
    title: 'Crypto Market Analysis 2024',
    category: 'YouTube',
    thumbnail: 'https://picsum.photos/seed/vid3/800/450',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    id: '4',
    title: 'Visual Storytelling Explained',
    category: 'Commercial',
    thumbnail: 'https://picsum.photos/seed/vid4/800/450',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    id: '5',
    title: 'Productivity Hacks for Editors',
    category: 'Shorts',
    thumbnail: 'https://picsum.photos/seed/vid5/450/800',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    id: '6',
    title: 'Space Exploration Doc',
    category: 'YouTube',
    thumbnail: 'https://picsum.photos/seed/vid6/800/450',
    youtubeId: 'dQw4w9WgXcQ'
  }
];

const PortfolioGrid: React.FC = () => {
  return (
    <div id="portfolio" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black mb-4">SELECTED <span className="text-blue-500">WORKS</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          From viral YouTube series to conversion-heavy TikTok hooks. Every frame is engineered for maximum watch time.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {works.map((work) => (
          <div key={work.id} className="group relative overflow-hidden rounded-2xl glass-card transition-all duration-500 hover:scale-[1.02]">
            <div className="aspect-video relative overflow-hidden">
               <img 
                src={work.thumbnail} 
                alt={work.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-blue-600 p-4 rounded-full shadow-lg shadow-blue-500/50">
                  <Play className="w-6 h-6 text-white fill-current" />
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-500">{work.category}</span>
                <ExternalLink className="w-4 h-4 text-slate-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-100 group-hover:text-white transition-colors">
                {work.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioGrid;
