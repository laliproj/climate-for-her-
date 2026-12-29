import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { STORIES } from '../data/siteConfig';

const CATEGORIES = ['All', 'Featured Story', 'Community Voices', 'Climate Education'] as const;

export function StoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredStories =
    selectedCategory === 'All'
      ? STORIES
      : STORIES.filter((s) => s.category === selectedCategory);

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D43]">
            Editorial Journal
          </p>
          <h1 className="mt-4 max-w-4xl font-editorial text-5xl leading-[1.06] font-semibold text-[#14221B] sm:text-6xl">
            Stories &amp; Voices
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#14221B]/75">
            Field dispatches, community perspectives, and climate education essays.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-3 border-b border-[#E5DFD3] pb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#1B3B2B] text-[#F9F7F2]'
                  : 'border border-[#D4CBB8] bg-[#F2EFE9] text-[#14221B] hover:border-[#1B3B2B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-3">
          {filteredStories.map((story) => (
            <Reveal key={story.id} className="group flex flex-col">
              <Link to={`/stories/${story.slug}`} className="block overflow-hidden bg-[#E5DFD3]">
                <img
                  src={story.image}
                  alt={story.imageAlt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="mt-5 flex flex-1 flex-col">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B85D43]">
                  {story.category}
                </span>
                <h2 className="mt-2 font-editorial text-2xl font-semibold text-[#14221B]">
                  <Link to={`/stories/${story.slug}`} className="hover:text-[#1B3B2B]">
                    {story.headline}
                  </Link>
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#14221B]/75">
                  {story.intro}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#E5DFD3] pt-4 text-xs text-[#6E8577]">
                  <span>{story.readTime}</span>
                  <Link
                    to={`/stories/${story.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#1B3B2B]"
                  >
                    Read
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
