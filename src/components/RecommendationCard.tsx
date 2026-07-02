import type { CarRecommendation } from '../types';
import './RecommendationCard.css';

interface RecommendationCardProps {
  recommendation: CarRecommendation;
  rank: number;
}

export function RecommendationCard({ recommendation, rank }: RecommendationCardProps) {
  const {
    brand,
    model,
    launchYear,
    segment,
    fuelType,
    exShowroomPrice,
    notableFeatures,
    relevanceScore,
    suitabilityReason,
  } = recommendation;

  return (
    <article className="recommendation-card" aria-label={`Rank ${rank}: ${brand} ${model}`}>
      <div className="recommendation-card__header">
        <span className="recommendation-card__rank" aria-label={`Rank ${rank}`}>
          #{rank}
        </span>
        <div className="recommendation-card__title">
          <h3 className="recommendation-card__name">
            {brand} {model}
          </h3>
          <span className="recommendation-card__year">{launchYear}</span>
        </div>
        <div className="recommendation-card__score" aria-label={`Relevance score: ${relevanceScore} out of 100`}>
          <span className="recommendation-card__score-value">{relevanceScore}</span>
          <span className="recommendation-card__score-label">/ 100</span>
        </div>
      </div>

      <div className="recommendation-card__details">
        <div className="recommendation-card__tag">{segment}</div>
        <div className="recommendation-card__tag">{fuelType}</div>
        <div className="recommendation-card__tag recommendation-card__tag--price">
          {typeof exShowroomPrice === 'number'
            ? `₹ ${exShowroomPrice} Lakhs`
            : `₹ ${exShowroomPrice.min} - ${exShowroomPrice.max} Lakhs`}
        </div>
      </div>

      {notableFeatures && (
        <div className="recommendation-card__features">
          <span className="recommendation-card__features-label">Features:</span>
          <span className="recommendation-card__features-text">{notableFeatures}</span>
        </div>
      )}

      {suitabilityReason && (
        <div className="recommendation-card__reason">
          <span className="recommendation-card__reason-label">Why this car:</span>
          <p className="recommendation-card__reason-text">{suitabilityReason}</p>
        </div>
      )}
    </article>
  );
}
