import styles from "./Rating.module.css";
type RatingProps = {
  value: number;
};
const MAX_STARS = 5;

export default function Rating({ value }: RatingProps) {
  const rounded = Math.round(value * 2) / 2;
  const fullStars = Math.floor(rounded);
  const hasHalfStar = rounded % 1 !== 0;
  return (
    <div className={styles.rating} role="img" aria-label={`Rated ${value} out of ${MAX_STARS}`}>
      {Array.from({ length: fullStars }, (_, index) => (
        <span key={`full-${index}`} aria-hidden="true">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
          >
            <path
              d="M9 0L12 6L18 6.75L13.88 11.37L15 18L9 15L3 18L4.13 11.37L0 6.75L6 6L9 0Z"
              fill="#FFC700"
            />
          </svg>
        </span>
      ))}

      {hasHalfStar && (
        <span aria-hidden="true">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M7.1563 7.0125L0.800049 7.9375L5.40005 12.4188L4.31255 18.75L10 15.7625V1.25L7.1563 7.0125Z"
              fill="#FFC700"
            />
          </svg>
        </span>
      )}
    </div>
  );
}
