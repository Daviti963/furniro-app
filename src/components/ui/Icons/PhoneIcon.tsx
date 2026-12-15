interface IconProp {
  className?: string;
}

export default function PhoneIcon({ className }: IconProp) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M23.35 17.64 18.1 15.4a1.13 1.13 0 0 0-1.31.32l-2.32 2.84A17.35 17.35 0 0 1 6.17 10.27l2.84-2.32a1.12 1.12 0 0 0 .32-1.31L7.08 1.39A1.13 1.13 0 0 0 5.79.74L.87 1.87A1.13 1.13 0 0 0 0 2.97C0 15 9.76 24.75 21.77 24.75a1.12 1.12 0 0 0 1.1-.87l1.13-4.88a1.14 1.14 0 0 0-.65-1.36Z"
        fill="currentColor"
      />
    </svg>
  );
}
