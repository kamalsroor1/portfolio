import React from "react";

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

export const Github: React.FC<IconProps> = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const Linkedin: React.FC<IconProps> = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const PythonIcon: React.FC<IconProps> = ({ size = 20, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M12 0C6.55 0 7.02 2.37 7.02 2.37V4.8h5.08v.75H5.16S2 5.16 2 10.59c0 5.43 2.76 5.23 2.76 5.23H6.3v-2.58s-.17-3.07 3.07-3.07h5.18s2.96.06 2.96-2.88V2.37S20.04 0 12 0zm-2.45 1.66c.55 0 .99.45.99.99 0 .55-.44.99-.99.99a.992.992 0 0 1-.99-.99c0-.54.44-.99.99-.99zM12 24c5.45 0 4.98-2.37 4.98-2.37v-2.43h-5.08v-.75h6.94S22 18.84 22 13.41c0-5.43-2.76-5.23-2.76-5.23H17.7v2.58s.17 3.07-3.07 3.07H9.45s-2.96-.06-2.96 2.88v4.91S3.96 24 12 24zm2.45-1.66c-.55 0-.99-.45-.99-.99 0-.55.44-.99.99-.99.55 0 .99.44.99.99 0 .54-.44.99-.99.99z" />
  </svg>
);

export const FastAPIIcon: React.FC<IconProps> = ({ size = 20, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm1.48 4.364l.872 4.364H17.5l-6.98 10.91-.872-4.364H6.5l6.98-10.91z" />
  </svg>
);

