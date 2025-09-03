
import { cn } from '@/lib/utils';
import type { SVGProps } from 'react';

export default function MainLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <path d="M12 8V2" stroke="url(#logo-gradient)"></path>
      <path d="M12.79 21.41 16 16" stroke="url(#logo-gradient)"></path>
      <path d="M21.17 12.55a2.4 2.4 0 0 1-1.62 1.95L15 16l-4 4-4-4-4.55-1.5a2.4 2.4 0 0 1-1.62-1.95L2 4l10 4 10-4Z" stroke="url(#logo-gradient)"></path>
      <path d="m18 19-2-2" stroke="url(#logo-gradient)"></path>
      <path d="m6 19-2-2" stroke="url(#logo-gradient)"></path>
    </svg>
  );
}
