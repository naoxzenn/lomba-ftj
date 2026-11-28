import { ArrowUpRight, BookOpen, MapPin } from "lucide-react";
import { heritageItems } from "@/lib/heritage";
import type { Recommendation } from "@/lib/chat/chat-types";

type RecommendationCardProps = {
  recommendation: Recommendation;
  onSelectHeritage?: ((id: string) => void) | undefined;
};

export function RecommendationCard({ recommendation, onSelectHeritage }: RecommendationCardProps) {
  const editorialItem = recommendation.heritageId
    ? heritageItems.find((item) => item.id === recommendation.heritageId)
    : undefined;

  const displayName = editorialItem?.name ?? recommendation.name;
  const displayDescription = editorialItem?.description ?? recommendation.description;
  const displayLocation = recommendation.location ?? editorialItem?.location;
  const displayCategory = editorialItem?.category ?? recommendation.category;

  return (
    <article className="svara-rec-card">
      <div className="svara-rec-header">
        <span className="svara-rec-category">{displayCategory}</span>
        {editorialItem && <span className="svara-rec-badge">Kurasi SVARA</span>}
      </div>
      <h4 className="svara-rec-title">{displayName}</h4>
      <p className="svara-rec-desc">{displayDescription}</p>
      {displayLocation && (
        <p className="svara-rec-location">
          <MapPin size={12} aria-hidden="true" />
          <span>{displayLocation}</span>
        </p>
      )}
      <div className="svara-rec-actions">
        {editorialItem && onSelectHeritage && (
          <button
            type="button"
            className="svara-rec-link"
            onClick={() => onSelectHeritage(editorialItem.id)}
          >
            <BookOpen size={12} aria-hidden="true" />
            <span>Buka cerita editorial</span>
          </button>
        )}
        {recommendation.sourceUrl && (
          <a
            href={recommendation.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="svara-rec-link"
          >
            <span>Lihat sumber</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
