interface IconProp {
  className?: string;
}

export default function ClockIcon({ className }: IconProp) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="23"
      height="23"
      viewBox="0 0 23 23"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11.5 0C5.15 0 0 5.15 0 11.5S5.15 23 11.5 23 23 17.85 23 11.5 17.85 0 11.5 0Zm4.15 15.68-.92 1.15a.74.74 0 0 1-1.04.11l-3.07-2.28a1.84 1.84 0 0 1-.7-1.45V6.12c0-.41.33-.74.74-.74h1.48c.41 0 .74.33.74.74v6.46l2.66 1.95c.32.26.37.73.11 1.05Z"
        fill="currentColor"
      />
    </svg>
  );
}
