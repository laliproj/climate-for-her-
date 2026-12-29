import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Share2 } from 'lucide-react';
import { STORIES } from '../data/siteConfig';

export function StoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const story = STORIES.find((s) => s.slug === slug) ?? STORIES[0];
  const related = STORIES.filter((s) => s.id !== story.id).slice(0, 2);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: story.headline, url: window.location.href }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
  };

  return (
    <article className="pt-28">
      <div className="mx-auto max-w-4xl px-6 py-12 lg:px-10 lg:py-16">
        <Link
          to="/stories"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#6E8577] hover:text-[#1B3B2B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Stories
        </Link>

        <div className="mt-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D43]">
            {story.category}
          </span>
          <h1 className="mt-3 font-editorial text-4xl leading-tight font-semibold text-[#14221B] sm:text-5xl">
            {story.headline}
          </h1>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[#E5DFD3] py-4 text-xs text-[#6E8577]">
            <div>
              <span className="font-semibold text-[#14221B]">{story.author}</span>
              <span className="mx-2">&bull;</span>
              <span>{story.roleOrCommunity}</span>
              <span className="mx-2">&bull;</span>
              <time dateTime={story.publishedAt}>{story.publishedAt}</time>
            </div>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 font-medium text-[#1B3B2B] hover:text-[#B85D43]"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              Share
            </button>
          </div>
        </div>

        <div className="mt-10 overflow-hidden bg-[#E5DFD3]">
          <img
            src={story.image}
            alt={story.imageAlt}
            className="aspect-[16/10] w-full object-cover"
          />
        </div>

        <div className="mt-10 space-y-6 text-lg leading-relaxed text-[#14221B]/85">
          <p className="font-editorial text-2xl leading-snug text-[#14221B]">{story.intro}</p>
          {story.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {related.length > 0 && (
          <div className="mt-20 border-t border-[#D4CBB8] pt-12">
            <h2 className="font-editorial text-3xl font-semibold text-[#14221B]">
              Related Stories
            </h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {related.map((item) => (
                <Link key={item.id} to={`/stories/${item.slug}`} className="group block">
                  <div className="overflow-hidden bg-[#E5DFD3]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-3 font-editorial text-xl font-semibold text-[#14221B] group-hover:text-[#1B3B2B]">
                    {item.headline}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
