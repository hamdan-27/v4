import { css } from 'styled-components';

const variables = css`
  :root {
    --bg-dark: #10071f;
    --bg: #180c2e;
    --bg-light: #241440;
    --bg-lightest: #3a2461;
    --bg-shadow: rgba(16, 7, 31, 0.7);
    --dark-slate: #64557d;
    --slate: #a296ba;
    --light-slate: #bfb4d6;
    --lightest-slate: #e0d6f7;
    --white: #f4eeff;
    --accent: #ffd166;
    --purple: #9847ff;
    --purple-tint: rgba(152, 71, 255, 0.15);
    --pink: #f57dff;
    --blue: #57cbff;
    --dark-purple: #1a0b2e;
    --gold: #ffd700;
    --dark-charcoal: #121212;
    --coral: #ff7f50;
    --deep-teal: #003b49;
    --peach: #ffb6a3;
    --dark-gray: #1c1c1c;
    --electric-blue: #00b2ff;
    --deep-burgundy: #2d0c10;
    --mint: #98ff98;

    --font-sans: 'Calibre', 'Inter', 'San Francisco', 'SF Pro Text', -apple-system, system-ui,
      sans-serif;
    --font-mono: 'SF Mono', 'Fira Code', 'Fira Mono', 'Roboto Mono', monospace;

    --fz-xxs: 12px;
    --fz-xs: 13px;
    --fz-sm: 14px;
    --fz-md: 16px;
    --fz-lg: 18px;
    --fz-xl: 20px;
    --fz-xxl: 22px;
    --fz-heading: 32px;

    --border-radius: 4px;
    --nav-height: 100px;
    --nav-scroll-height: 70px;

    --tab-height: 42px;
    --tab-width: 120px;

    --easing: cubic-bezier(0.645, 0.045, 0.355, 1);
    --transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

    --hamburger-width: 30px;

    --ham-before: top 0.1s ease-in 0.25s, opacity 0.1s ease-in;
    --ham-before-active: top 0.1s ease-out, opacity 0.1s ease-out 0.12s;
    --ham-after: bottom 0.1s ease-in 0.25s, transform 0.22s cubic-bezier(0.55, 0.055, 0.675, 0.19);
    --ham-after-active: bottom 0.1s ease-out,
      transform 0.22s cubic-bezier(0.215, 0.61, 0.355, 1) 0.12s;
  }
`;

export default variables;
