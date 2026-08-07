import type { StrapiApp } from '@strapi/strapi/admin';

import '@fontsource-variable/alan-sans';
import '@fontsource-variable/inter';
import './app.css';

import logo from './extensions/logo.svg';

// Palette mirrors landingpage design tokens
// (landingpage/styles/globals/token-colors.css + semantic-colors.css)
const lightTheme = {
  colors: {
    primary100: '#E5FFFC',
    primary200: '#A9F1EA',
    primary500: '#39DBCA',
    primary600: '#31BBAC',
    primary700: '#1F7B71',

    buttonPrimary500: '#39DBCA',
    buttonPrimary600: '#31BBAC',
    buttonNeutral0: '#FFFFFF',

    neutral0: '#FFFFFF',
    neutral100: '#F7F9FB',
    neutral150: '#F0F2F7',
    neutral200: '#E1E5EF',
    neutral300: '#D9DFEB',
    neutral400: '#A3A7B0',
    neutral500: '#8B8E95',
    neutral600: '#6D7076',
    neutral700: '#55585C',
    neutral800: '#36383B',
    neutral900: '#2A2C2E',
    neutral1000: '#000000',

    danger100: '#FEF2F2',
    danger200: '#FECACA',
    danger500: '#EF4444',
    danger600: '#DC2626',
    danger700: '#B91C1C',

    success100: '#F0FDF4',
    success200: '#BBF7D0',
    success500: '#22C55E',
    success600: '#16A34A',
    success700: '#15803D',

    warning100: '#FFF7ED',
    warning200: '#FED7AA',
    warning500: '#F97316',
    warning600: '#EA580C',
    warning700: '#C2410C',

    secondary100: '#EFF6FF',
    secondary200: '#BFDBFE',
    secondary500: '#3B82F6',
    secondary600: '#2563EB',
    secondary700: '#1D4ED8',

    alternative100: '#FAF5FF',
    alternative200: '#E9D5FF',
    alternative500: '#A855F7',
    alternative600: '#9333EA',
    alternative700: '#7E22CE',
  },
};

const darkTheme = {
  colors: {
    primary100: '#1E3B38',
    primary200: '#1F7B71',
    primary500: '#31BBAC',
    primary600: '#39DBCA',
    primary700: '#8FEDE3',

    buttonPrimary500: '#39DBCA',
    buttonPrimary600: '#31BBAC',
    buttonNeutral0: '#FFFFFF',

    neutral0: '#36383B',
    neutral100: '#2B2D30',
    neutral150: '#26282A',
    neutral200: '#55585C',
    neutral300: '#6D7076',
    neutral400: '#8B8E95',
    neutral500: '#A3A7B0',
    neutral600: '#C3C6CC',
    neutral700: '#D9DFEB',
    neutral800: '#E8ECF3',
    neutral900: '#F7F9FB',
    neutral1000: '#FCFCFE',

    danger100: '#7F1D1D',
    danger200: '#991B1B',
    danger500: '#EF4444',
    danger600: '#F87171',
    danger700: '#FCA5A5',

    success100: '#14532D',
    success200: '#166534',
    success500: '#22C55E',
    success600: '#4ADE80',
    success700: '#86EFAC',

    warning100: '#7C2D12',
    warning200: '#9A3412',
    warning500: '#F97316',
    warning600: '#FB923C',
    warning700: '#FDBA74',

    secondary100: '#1E3A8A',
    secondary200: '#1E40AF',
    secondary500: '#3B82F6',
    secondary600: '#60A5FA',
    secondary700: '#93C5FD',

    alternative100: '#581C87',
    alternative200: '#6B21A8',
    alternative500: '#A855F7',
    alternative600: '#C084FC',
    alternative700: '#D8B4FE',
  },
};

export default {
  config: {
    locales: ['vi'],
    auth: {
      logo,
    },
    translations: {
      en: {
        'Auth.form.welcome.title': 'Welcome to Holistic Admin!',
        'Auth.form.welcome.subtitle': 'Log in to your admin account',
      },
    },
    theme: {
      light: lightTheme,
      dark: darkTheme,
    },
  },
  bootstrap(_app: StrapiApp) {
    // Strapi hardcodes the tab title ("Strapi Admin" in the HTML template,
    // "<page> | Strapi" set on every navigation) with no config to override,
    // so rewrite it whenever it changes.
    const rebrandTitle = () => {
      const next = document.title
        .replace('Strapi Admin', 'Holistic Admin')
        .replace('| Strapi', '| Holistic Admin');
      if (next !== document.title) {
        document.title = next;
      }
    };
    rebrandTitle();
    const titleElement = document.querySelector('title');
    if (titleElement) {
      new MutationObserver(rebrandTitle).observe(titleElement, {
        childList: true,
      });
    }
  },
};
