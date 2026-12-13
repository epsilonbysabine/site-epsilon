import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Site statique : les contenus Wix (blog, prestations) sont lus au moment du build,
// la réservation et le formulaire de contact appellent Wix depuis le navigateur.
export default defineConfig({
  site: 'https://epsilonbysabine.com',
  trailingSlash: 'ignore',
  // Plan du site pour Google (sitemap-index.xml) ; pages masquées et 404 exclues.
  integrations: [sitemap({ filter: (page) => !/\/(404|merci|mespartenaires|ateliers-developpement-personnel)\/?$/.test(page) })],
  redirects: {
    // Anciennes adresses du site Wix
    '/general-8': '/creativite-innovation',
    '/team-4': '/ateliers-developpement-personnel',
    '/ateliers-préparation-mentale': '/ateliers-preparation-mentale',
    // Pages de réservation générées par Wix sur l'ancien site
    '/booking-calendar/coaching-entreprise': '/book-online',
    '/service-page/coaching-entreprise': '/book-online',
    '/service-page/preparation-mentale-collective-etudiants': '/book-online',
    '/service-page/preparation-mentale-collective-sportifs': '/book-online',
  },
});
