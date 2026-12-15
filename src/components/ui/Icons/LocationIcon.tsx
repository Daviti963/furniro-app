interface IconProp {
  className?: string;
}

export default function LocationIcon({ className }: IconProp) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="28"
      viewBox="0 0 22 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11 0C4.93 0 0 4.93 0 11c0 8.25 11 17 11 17s11-8.75 11-17c0-6.07-4.93-11-11-11Zm0 15a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"
        fill="currentColor"
      />
    </svg>
  );
}
