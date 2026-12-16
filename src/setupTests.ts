import '@testing-library/jest-dom';

// Configurer Jest globalement
import { jest } from '@jest/globals';

import dotenv from 'dotenv';

// Charge les variables d'environnement du fichier .env.test
dotenv.config({ path: '.env.test', quiet: true }); // quiet : dotenv >= 17 logue chaque chargement par défaut

global.jest = jest;

// Mock pour react-i18next
jest.mock('react-i18next', () => ({
  // retourner la clé telle quelle au lieu de la traduction
  useTranslation: () => {
    return {
      t: (key: string) => key,
      i18n: {
        changeLanguage: () => new Promise(() => {}),
        language: 'fr',
      },
    };
  },
  initReactI18next: {
    type: '3rdParty',
    init: () => {},
  },
}));

// Mock pour TextEncoder/TextDecoder qui sont utilisés par react-router mais non disponibles dans l'environnement de test
Object.defineProperty(global, 'TextEncoder', {
  value: class {
    encode(input: string) {
      return new Uint8Array(Buffer.from(input));
    }
  }
});

Object.defineProperty(global, 'TextDecoder', {
  value: class {
    decode(input?: Uint8Array) {
      if (!input) return '';
      return Buffer.from(input).toString();
    }
  }
});

// Polyfill crypto.randomUUID for jsdom environment
if (typeof crypto === 'undefined' || typeof crypto.randomUUID !== 'function') {
  const nodeCrypto = require('crypto') as typeof import('crypto');
  Object.defineProperty(global, 'crypto', {
    value: {
      ...global.crypto,
      randomUUID: () => nodeCrypto.randomUUID(),
    },
    writable: true,
  });
}

// Autres configurations de test pourraient être ajoutées ici
