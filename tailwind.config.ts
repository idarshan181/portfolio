/* eslint-disable ts/no-require-imports */
import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

// Opacity modifiers (bg-ink/50) work on every token.
const token = (name: string) => `color-mix(in oklab, var(--color-${name}) calc(<alpha-value> * 100%), transparent)`;

const paints = ['yellow', 'red', 'go', 'steel', 'steel-2', 'white', 'ink', 'ink-2', 'graphite'];

export default {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    // The 3D scenes change their plan at 600, 1000 and 1200: see components/scene/plans.ts.
    screens: { sm: '600px', md: '1000px', lg: '1200px', xl: '1300px' },
    extend: {
      fontFamily: {
        sans: 'var(--font-body)',
        display: 'var(--font-body)',
      },
      // Mona Sans is cut to weights 450 to 850.
      fontWeight: { normal: '450', medium: '500', semibold: '650', bold: '700', extrabold: '750', black: '850' },
      // Add new names to lib/utils.ts too, or cn() takes them for colours.
      fontSize: {
        body: ['1.0625rem', '1.5'],
        lead: ['clamp(1.125rem, .35vw + 1.02rem, 1.375rem)', '1.45'],
        title: ['clamp(1.5rem, 1vw + 1.05rem, 2.125rem)', '1.08'],
        section: ['clamp(2.125rem, 3.3vw + 1rem, 4.5rem)', '1'],
        figure: ['clamp(4.5rem, 14vw, 14rem)', '.8'],
      },
      borderRadius: { lg: '7px', md: '6px', sm: '5px' },
      transitionTimingFunction: { DEFAULT: 'cubic-bezier(.16, 1, .3, 1)' },
      colors: {
        ...Object.fromEntries(paints.map(name => [name, token(name)])),
        // The names components/ui uses.
        background: token('steel'),
        foreground: token('ink'),
        card: { DEFAULT: token('white'), foreground: token('ink') },
        popover: { DEFAULT: token('white'), foreground: token('ink') },
        primary: { DEFAULT: token('ink'), foreground: token('white') },
        muted: { DEFAULT: token('steel'), foreground: token('muted') },
        accent: { DEFAULT: token('yellow'), foreground: token('ink') },
        destructive: { DEFAULT: token('alert'), foreground: token('white') },
        border: token('ink'),
        input: token('ink'),
        ring: token('focus'),
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    // still: styles for visitors who get the pictures and not the moving scenes.
    // `html` makes them win over the screen variants, which come later in the stylesheet.
    // flat: the same, and also for screens too short for the pinned stages of the home page, such as a phone on its side.
    plugin(({ addVariant }) => {
      const still = [
        '@media (prefers-reduced-motion: reduce) { html & }',
        '@media (scripting: none) { html & }',
        'html.scenes-off &',
      ];
      addVariant('still', still);
      addVariant('flat', [...still, '@media (max-height: 599.98px) { html & }']);
    }),
  ],
} satisfies Config;
