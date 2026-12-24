/* eslint-disable ts/no-require-imports */
import type { Config } from 'tailwindcss';

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      // The system uses 400 and 500 only, so heavier utilities resolve to 500.
      fontWeight: {
        semibold: '500',
        bold: '500',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      colors: {
        background: token('background'),
        foreground: token('foreground'),
        raised: token('raised'),
        faint: token('faint'),
        positive: token('positive'),
        card: {
          DEFAULT: token('card'),
          foreground: token('foreground'),
        },
        popover: {
          DEFAULT: token('card'),
          foreground: token('foreground'),
        },
        primary: {
          DEFAULT: token('primary'),
          foreground: token('primary-foreground'),
          hover: token('primary-hover'),
          ink: token('primary-ink'),
        },
        secondary: {
          DEFAULT: token('raised'),
          foreground: token('foreground'),
        },
        muted: {
          DEFAULT: token('raised'),
          foreground: token('muted-foreground'),
        },
        accent: {
          DEFAULT: token('raised'),
          foreground: token('foreground'),
        },
        destructive: {
          DEFAULT: token('destructive'),
          foreground: token('destructive-foreground'),
        },
        border: 'rgb(var(--foreground) / var(--hairline))',
        input: 'rgb(var(--foreground) / 0.16)',
        ring: token('primary-ink'),
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
