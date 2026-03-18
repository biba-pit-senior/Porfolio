import React from 'react';

// We'll set up an array of your pieces so it's easy to add/remove them later.
const galleryItems = [
  { id: 1, title: 'Nail Salon UI - Home', category: 'UI/UX Design', color: 'bg-yellow-400', height: 'h-64' },
  { id: 2, title: 'Die-Cut Sticker Sheet', category: 'Print Production', color: 'bg-blue-500', height: 'h-96' },
  { id: 3, title: 'Character Sprite Set', category: 'Digital Illustration', color: 'bg-orange-500', height: 'h-72' },
  { id: 4, title: 'Nail Salon UI - Booking', category: 'UI/UX Design', color: 'bg-white', height: 'h-80' },
  { id: 5, title: 'Vinyl Banner Mockup', category: 'Print Production', color: 'bg-green-500', height: 'h-64' },
  { id: 6, title: 'Environment Concept', category: 'Digital Illustration', color: 'bg-yellow-400', height: 'h-96' },
];

export default function ArtGallery() {
  return (
    <div className="w-full max-w-6xl mx-auto p-8">
      <div className="flex justify-between items-end mb-8 border-b-8 border-black pb-4">
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-black">
          Selected Works
        </h2>
        <span className="text-xl font-bold uppercase hidden sm:block">
          The Gallery
        </span>
      </div>

      {/* The Masonry Grid using CSS Columns */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
        {galleryItems.map((item) => (
          <div 
            key={item.id} 
            className="group break-inside-avoid cursor-pointer"
          >
            {/* The Image Container */}
            <div 
              className={`w-full ${item.height} ${item.color} border-4 border-black rounded-[2rem] transition-all duration-300 ease-in-out group-hover:-translate-y-2 group-hover:-translate-x-2 group-hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center relative overflow-hidden`}
            >
              {/* This span is just for the placeholder. You will replace this entire div's contents with an actual <img> tag later */}
              <span className="font-black text-2xl opacity-50 mix-blend-overlay rotate-[-10deg]">
                IMAGE
              </span>
            </div>
            
            {/* The Label */}
            <div className="mt-4 px-2">
              <h3 className="text-xl font-black text-black uppercase tracking-wide">
                {item.title}
              </h3>
              <p className="font-bold text-black/60 text-sm uppercase mt-1">
                {item.category}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}