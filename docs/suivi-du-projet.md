# Suivi du projet : nouveau site Epsilon

Résumé des échanges avec Claude (novembre 2026) pour reprendre le travail plus tard.

## Où trouver le site

- Code : dépôt `epsilonbysabine/site-epsilon`, branche `claude/epsilon-wix-headless-bsnt7h`
- Site en ligne : https://epsilonbysabine.com
- Aperçu (lien privé, à partager depuis le bouton de partage de la page) : https://claude.ai/artifact/HB7ooTsZn21sbkzmAVd6mo
- Une seule version du site depuis le 13/12/2026 : la version chaleureuse. Les versions d'origine et épurée ont été retirées du code et leurs aperçus supprimés à la demande de Sabine.

## Décisions prises

- Ton : le site parle à la première personne (« je ») et vouvoie le visiteur.
- Baseline : « Libérez et développez votre performance. »
- Accroche de l'accueil : « Plus qu'une préparation ponctuelle, un apprentissage de tous les jours : mieux vous analyser, maîtriser vos outils, gagner en efficacité et performer, dans votre métier comme dans votre discipline. »
- Premier entretien de 30 minutes : **offert**.
- « Pack découverte » renommé « État des lieux mental », puis « Bilan de vos ressources », puis **« Profil de performance »** (3 décembre 2026 : « ressources » faisait penser à l'argent). Phrase sous le titre : « Un point complet sur vos forces, vos freins et vos ressources, pour bâtir un accompagnement sur mesure. » Ancre de la page : `#profil`.
- Encart « Séances de préparation mentale » : « Un accompagnement sur mesure, qui commence par le Profil de performance, pour développer votre mental et performer au quotidien. » (plus de carte « Bilan » à part sur l'accueil).
- E-mail : epsilonbysabine@gmail.com
- Zone : Avignon, partout en France métropolitaine et dans les DROM-COM.
- Accueil allégé : accroche, liste de toutes les offres, logos clients, trois témoignages, contact. Sous le titre de chaque page, des liens directs vers ce qu'elle propose.
- Menu : Préparation mentale, Audios, Entreprises, Ateliers, Formations, Tarifs, À propos, Blog (menu complet à partir de 1 152 px de large, menu « burger » en dessous).
- Entreprises : coaching individuel et d'équipe, entretien de parcours professionnel, retour au travail après un burn-out, réunions efficaces, créativité et innovation, formations.
- Préparation mentale (thèmes) : Performance, Confiance en soi, Estime de soi, Motivation, Adaptabilité, Combativité, Réactivité, Activation, Concentration, Fixation d'objectif, Cohésion d'équipe.
- Ateliers chez vous : 6 à 10 personnes, 1 h 30 (horaire libre, à convenir avec l'hôte), 25 € par personne, repas partagé, atelier offert à l'hôte + 30 min de coaching personnalisé ; Vaucluse, Gard, Bouches-du-Rhône, Drôme, Ardèche ; dix ateliers titrés (dont « La charge mentale, comment s'en alléger » et « Prévoir, apprendre, réussir : l'art de la visualisation »).
- Créativité & innovation et Formations : recommandations des étudiants de l'IMT Lille Douai.
- Page Partenaires : masquée (`visiblePages.partenaires` dans `src/config/site.ts`), à réafficher ou supprimer plus tard.
- Bouton « remonter en haut » sur toutes les pages.
- Nouveaux tarifs appliqués dès maintenant (plus de mention du 1er janvier 2027) :
  - séances : 40 € les 30 min / 70 € l'heure (étudiant, sportif d'un club partenaire) ; 50 € / 90 € (salarié) ;
  - Profil de performance : 210 € / 270 €, restitution comprise ;
  - entreprises : coaching individuel dès 140 € l'heure, équipe dès 500 € la demi-journée / 900 € la journée, le reste sur devis.
- Page **Tarifs** (`/tarifs`) qui récapitule toutes les offres. Un prix modifié doit l'être sur cette page ET sur la page de l'offre.
- Pages entreprises : pas d'entretien offert, bouton « Demander un devis » (e-mail).
- Ateliers pour sportifs : 2 h, 6 à 10 personnes, 30 € par personne, 7 thèmes.
- Atelier pour les parents de jeunes compétiteurs : page à part (`/atelier-parents`), 1 h 30, 6 à 10 personnes, 25 € par personne, en groupe ou en club. Quatre thèmes : avant la compétition, durant la compétition, après la compétition, « Parent, coach, supporter : trouver sa juste place ». Formulations valables pour tous les sports (pas de terrain, tribunes ni match).
- Ateliers de développement personnel (pack de 3 ateliers, 135 €) : **en sommeil**, page masquée (`visiblePages.ateliersDevPerso`). Rien n'est supprimé.
- Séances de préparation mentale : essentiellement en extérieur (« aérer ses neurones ») ; selon ce que nous travaillons, au bureau ou au club.
- À propos : « Epsilon est né de ces deux passions. »
- Entretien professionnel : dessin des entretiens annuels retiré.
- Entreprises : les **entretiens de parcours professionnel** ouvrent la page (grand bloc : accroche, « Ce que vous y gagnez », « Ce que dit la loi depuis le 26 octobre 2025 », boutons devis et page détaillée). Créativité et innovation : encadré au même niveau que « Réunions efficaces » et « Retour au travail après un burn-out ».
- Profil de performance (page Préparation mentale) : restitution sans mention « comprise dans le tarif » ; prix sur deux lignes (210 € / 270 €).
- Profil de performance : **partie intégrante des séances**, première étape de tout accompagnement. Déroulé : entretien offert de 30 min, puis le bilan, puis le nombre de séances fixé par contrat.
- Préparation mentale, « Pour qui ? » : sportifs (individuel ou équipe), étudiants et candidats aux concours, artistes, salariés et dirigeants d'entreprises, toute personne qui prépare un examen.
- À propos : chargée de projets RH (déploiement d'un SIRH dans un groupe de plus de 1 000 salariés) ; ceinture noire de judo, ancienne gardienne de hockey sur glace ; diplôme universitaire de préparation mentale et psychologie du sportif (Université de Lille) mis en avant ; partie « Diplôme et certifications » : PNL (maître praticienne), hypnose ériksonnienne (praticienne), thérapies brèves (niveau maître praticien), formation de formateur.
- Formations : partie « Écoles post-bac » (10 ans à l'IMT Lille Douai, aujourd'hui IMT Nord Europe ; plus de 90 % de satisfaction ; ateliers de créativité, communication, projets pratiques) et deux nouvelles recommandations d'étudiants (promotions 2021 et 2022). Les anciennes coordonnées (coaching-epsilon.net, ancien SIRET) ne sont pas utilisées.
- Contrat d'accompagnement en préparation mentale : document en ligne (https://claude.ai/artifact/MJYY3GU7J6t8gxMWH2pH7D), et en Word + PDF dans Google Drive, dossier « Epsilon by Sabine ». SIRET 521 832 972 00033 ; annulation 48 h ; paiement à la fin de chaque séance (espèces, carte, virement, pas de chèque) ; données conservées 3 ans ; bilan obligatoire ; pas de tableau. Tarif plein : « salarié, indépendant, dirigeant » (plus de « autres », comme sur le site ; mis à jour le 3 décembre 2026). À déposer aussi dans OneDrive › Documents › Epsilon › Préparation mentale › Contrat (pas d'accès OneDrive depuis Claude).
- Blog : aucune date de publication n'est affichée (ni sur les cartes, ni dans les articles), pour rester cohérent. Article « Partiels de janvier » : l'entretien offert est cité avant le bilan ; les audios sont annoncés pour les prochains examens, pas pour ceux de janvier.

## Textes modifiés (1er et 3 décembre 2026)

- Préparation mentale, « Comment se déroulent les séances » : « Ces résultats » (au lieu de « Ses ») ; « contrat » entre guillemets ; virgule après le premier « travailler ensemble » (au lieu des deux-points).
- Préparation mentale, « Combien de temps ? » : phrase « Pour un sportif, par exemple… fixés ! » supprimée ; reste « Cela peut être ponctuel ou sur l'année, tout dépend de l'objectif fixé au début des séances. »
- Profil de performance : deux étapes au lieu de trois. 1. Entretien semi-directif et tests. 2. Analyse, compte rendu écrit et restitution : « je retranscris, analyse vos réponses et rédige un compte rendu personnalisé qui vous sera présenté lors d'une séance de 30 minutes pour construire ensemble votre plan d'accompagnement. »
- Créativité et innovation : la page commence par « La créativité et l'innovation sont des compétences essentielles pour naviguer dans un monde en constante évolution. » (plus de « Bienvenue sur ma page… »).
- Entreprises, Qualité de vie au travail : commence par le bénéfice (« Des salariés qui trouvent du sens à leur travail sont plus sereins, plus engagés et moins exposés au stress. »), puis ce que fait Sabine, comme les autres cartes.
- Tarif plein nommé « salarié, indépendant, dirigeant, sportif d’un club non partenaire » partout (séances, Profil de performance, Audios + suivi ; pages Tarifs, Préparation mentale, Audios ; contrat en ligne, Word et PDF), au lieu de « salarié et autres » / « autres ».

## Navigation (décision du 3 décembre 2026)

- Les sommaires en haut de page ne contiennent que des liens vers la page elle-même (plus de liens vers d'autres pages, ex. Ateliers sportifs ne renvoie plus vers Atelier parents ni Ateliers chez vous).
- Chaque sous-page affiche « ← Retour à la page … » en haut (table `parentPages` dans `src/config/site.ts`) : Ateliers (sportifs, parents, chez vous, dev perso), Entreprises (Entretien professionnel, Créativité & innovation), À propos (Témoignages, Album photos). Le menu garde la rubrique parente soulignée.

## Entretien offert de 30 minutes (décision du 3 décembre 2026)

- Réservé à la **préparation mentale** : bouton et bloc contact « Réserver mon entretien offert de 30 min » uniquement sur la page Préparation mentale (`audience="preparation"`), la ligne « Premier entretien » de la page Tarifs (groupe Préparation mentale) et l'article sur les partiels.
- Partout ailleurs (accueil, ateliers, audios, à propos, blog…) : bouton « Prendre rendez-vous » ; entreprises : « Demander un devis ».
- Dans Wix Bookings : retirer « Entretien de 30 minutes offert » de la prestation « Coaching entreprise » (déjà noté plus bas).

## Modifications des 3 et 4 décembre 2026 (suite)

- **Menu** : Accueil, Préparation mentale, Ateliers, Entreprises, Formations, Audios, puis Tarifs, À propos, Blog. Dans les aperçus, la rubrique de la page affichée est soulignée.
- **Ateliers pour étudiants** : nouvelle page `/ateliers-etudiants` (8 thèmes, 2 h, 6 à 10 personnes, 30 €), reliée depuis Ateliers, Tarifs, Préparation mentale, l'accueil et le pied de page, avec « ← Retour à la page Ateliers ». Phrase : « … en toute autonomie pour réviser, comme pour le jour de l'examen. »
- **Noms** : « Ateliers pour parents » partout (comme sportifs et étudiants). Nombre de thèmes en chiffres (7, 8, 4, 10).
- **Page Ateliers** : ordre sportifs, parents, étudiants, chez vous, créativité ; « Ateliers en entreprise » retiré.
- **Accueil** : but de chaque atelier expliqué (sportifs, étudiants, parents « 4 thèmes au choix », chez vous « 10 thèmes au choix ») ; Formations : « Préparation mentale, créativité et communication, management et PNL, gestion du stress. Pour les entreprises et les écoles post-bac. » ; portrait plus petit, nom et fonction sur une ligne (« Sabine Djaouane, préparatrice mentale et coach », sans Avignon), titre et « Ce que je propose » remontés.
- **Préparation mentale** : ateliers parents et chez vous présentés par leur nombre de thèmes puis leur but ; « Pour qui ? » et « Profil de performance » remontés.
- **Ateliers pour sportifs** : détail du premier atelier retiré ; photo en face du titre.
- **Tarifs** : photo d'une pousse dans un pot de pièces en face du titre (`tarifs-pieces.jpg`) ; photo de chaque rubrique reprise dans sa section ; titres de rubrique sur une ligne, au-dessus de la photo et des prix ; prix des audios centrés face à la photo ; ligne « Ateliers de préparation mentale pour étudiants » ajoutée.
- **Entreprises** : titre « Entretiens professionnels, coaching et formations pour votre entreprise » ; section Tarifs retirée (prix uniquement sur la page Tarifs).
- **Formations** : titre « Formation créativité & communication » ; « Suivant vos besoins » : le management et la PNL, la préparation mentale, la gestion de stress.
- **À propos** : « Je suis formatrice en créativité et communication, management et PNL. » ; photo de la gardienne (noir et blanc) ajoutée à côté de celle avec l'entraîneur.
- **Audios** : étapes 1 à 4 centrées face à la photo (ordinateur).
- **Mise en page** : espaces entre les sections et en haut des pages réduits sur tout le site ; pas de double espace avant le bloc Contact (version chaleureuse).
- **Contrat** (en ligne, Word et PDF) : tarif plein étendu aux sportifs d'un club non partenaire. Nouveaux fichiers Drive : Word 1O12JlYY6GdJC-RtyMgp2mmXlo4-RuxU1, PDF 15OTEqJtf4_iUiNH1WZNM6ZmMrRS9wzRq (anciennes versions à la corbeille).

## Modifications des 5 et 6 décembre 2026

- **TVA** : toutes les mentions « TVA non applicable » retirées du site (Tarifs, Préparation mentale, Audios, ateliers sportifs, étudiants, parents, chez vous). Elles restent obligatoires sur les factures et dans le contrat (non modifié).
- **Tarifs entreprises** : coaching individuel à partir de 140 € l'heure ; accompagnement d'équipe à partir de 500 € la demi-journée et 900 € la journée.
- **Ateliers chez vous** : lien rapide « Offert à l'hôte » retiré (l'information sur l'hôte reste dans la page).
- **Audit face à la concurrence** (Avignon) : concurrents repérés (Optisport, Fabien Botella, Perrine Marly, Youri Martel, Coach For You, MU Formation, profils Superprof et Malt). Points forts : double compétence sport et entreprise, diplôme, tarifs clairs et au milieu du marché, offres originales (parents, étudiants, chez vous, audios). Points faibles restants : site pas encore en ligne, peu d'avis Google (4-5 contre 27 pour Coach For You), blog peu fourni, annuaires avec l'ancien nom (coach-de-sport.com), clubs partenaires absents, offre très large.
- **Visio** : « Séances à Avignon ou en visio, où que vous soyez » sur l'accueil et sous les tarifs de Préparation mentale (formule « à Avignon » faute de savoir s'il y a un cabinet).
- **Ancien nom** : « Epsilon Coaching » remplacé par « Epsilon by Sabine » dans les titres et descriptions Google (Formations, Blog, Entreprises, Entretien professionnel, Préparation mentale, À propos) et le pied de page ; coquilles de la page Partenaires corrigées.
- **Avis Google** (initiales seulement, fautes de frappe corrigées) : L. D. (kayak slalom, mai 2023), M. D. (maman d'une jeune sportive, mars 2024), L. S. (maman d'une compétitrice, mars 2024), R. G. (parent d'un judoka en sport-études, mars 2023 ; prénom de l'enfant remplacé par « R. »). Section « Ce qu'en disent les sportifs et leurs parents » sur Préparation mentale, en bas de la page Avis clients, et extraits sur l'accueil (L. D., M. D., Moro Prato). Données dans `src/data/testimonials.ts` (`googleReviews`), composant `GoogleReviews.astro`.
- **Messages de demande d'avis** (SMS vous/tu, e-mail particuliers, e-mail entreprises, conseils) : Google Drive › « Epsilon by Sabine » › « Avis Google » › « Messages de demande d'avis Google » (Docs 16GSJr1qUKEycXrL-7eStdZjdU9vW--eoYImPBzW1EEI ; lien d'avis https://g.page/r/CagvHH3YgukjEBM/review).

## Mise en ligne du 12 décembre 2026

- **Site en ligne sur https://epsilonbysabine.com** (version chaleureuse), hébergé par Netlify (offre gratuite, équipe « Sabine Djaouane's team », projet `site-epsilon`, adresse de secours site-epsilon.netlify.app). Netlify publie automatiquement chaque envoi sur la branche `claude/epsilon-wix-headless-bsnt7h`.
- Réglages Netlify : configuration manuelle (branche ci-dessus, `npm run build`, dossier `dist`) ; visibilité du projet passée en **Public** (Gérer › Who can see it › Customize › Public) ; HTTPS actif (Let's Encrypt, renouvellement automatique) et « Always use a secure connection » activé. Badge « Powered by Netlify » affiché (offre gratuite).
- DNS chez Wix (Domaines › Gérer les enregistrements DNS) : une seule ligne A `epsilonbysabine.com → 75.2.60.5` (les 3 lignes Wix 185.230.63.x supprimées) ; CNAME `www → site-epsilon.netlify.app` ; TXT `google-site-verification=…` pour Search Console. Aucun MX (pas d'e-mail sur le domaine).
- Adresse officielle du site : `https://epsilonbysabine.com` (sans www) dans `astro.config.mjs`.
- Google Search Console : propriété « Domaine » epsilonbysabine.com validée ; sitemap `https://epsilonbysabine.com/sitemap-index.xml` envoyé (« Impossible de récupérer » au premier essai, à revérifier) ; indexation demandée pour l'accueil et les pages principales. L'ancien sitemap Wix (`/sitemap.xml`) redirige vers le nouveau (`public/_redirects`).
- Ajouts techniques : plan du site (`@astrojs/sitemap`, pages masquées exclues), `robots.txt`, icônes (favicon PNG/ICO, icône iPhone) ; bouton « remonter » placé au-dessus du badge Netlify ; page Réservation avec les 7 prestations à jour (`src/data/services-snapshot.json`).
- Site **non relié à Wix** pour l'instant : blog et prestations viennent de la copie locale ; le bouton « Réserver » affiche le téléphone.
- Bandeaux LinkedIn créés (Drive › « Epsilon by Sabine ») : photo d'atelier au dojo, et gardienne de hockey (recommandé).

## Connexion à Wix par clé API (13 décembre 2026)

- Clé API Wix « Claude site Epsilon » créée par Sabine (site « monsite » uniquement, droits Wix Blog et Wix Bookings). Elle est enregistrée de façon sécurisée dans l'environnement cloud de Claude (jamais dans la conversation ni dans le dépôt).
- Wix Blog mis à jour par Claude :
  - article « Partiels de janvier : 5 outils de préparation mentale pour arriver serein le jour J » publié, avec la même adresse que sur le site (`partiels-de-janvier-5-outils-de-preparation-mentale`) et « Profil de performance » ; pas encore d'image de couverture ;
  - « 2022 » retiré du titre « C'est bientôt l'heure du bilan… » ;
  - anciens liens coaching-epsilon.net remplacés par epsilonbysabine.com (articles Gestion du stress, Mission de l'employeur, Réunions d'entreprise) ; ancienne adresse mail remplacée par epsilonbysabine@gmail.com.
- Horaires de Sabine dans Wix Bookings (mis à jour par Claude) : lundi, samedi et dimanche 8h-19h30 ; mardi 18h-20h30 ; mercredi, jeudi et vendredi 17h30-20h30. Départs de rendez-vous toutes les 30 minutes (réglé par Sabine dans Paramètres des réservations, vérifié le 13/12/2026).
- Lieux dans Wix (mis à jour par Claude) : « Avignon – Centre Medikinos » (rue du Mourelet, ou en extérieur), « Drôme » (en extérieur, sans adresse) et « En visio ». Avignon les lundi, vendredi, samedi et dimanche ; Drôme les mardi, mercredi et jeudi ; visio tous les jours sur les mêmes horaires. Réglé et vérifié sur la séance individuelle ; à étendre aux autres prestations.
- Ateliers collectifs : le lundi, le week-end ou le vendredi en fin de journée.
- Paiement choisi : en ligne ou sur place. Pour le paiement en ligne, Sabine doit relier un moyen de paiement dans Wix (Paramètres › Accepter les paiements : Wix Payments, Stripe ou PayPal) ; elle voit avec son banquier.
- Prestations Wix Bookings remplacées par Claude le 13/12/2026 (8 prestations, dans cet ordre) :
  1. Premier entretien offert (30 min, gratuit) ;
  2. Profil de performance (2 h 30, 210 € ou 270 € selon le profil choisi par le client) ;
  3. Séance de préparation mentale (30 min) : 40 € ou 50 € ;
  4. Séance de préparation mentale (1 h) : 70 € ou 90 € ;
  5. Ateliers pour sportifs (2 h, 30 €), 6. Ateliers pour étudiants (2 h, 30 €), 7. Ateliers pour parents (1 h 30, 25 €) : sur demande, réservation en ligne désactivée (pas encore de dates) ;
  8. Coaching entreprise : sur devis, réservation en ligne désactivée.
  Wix n'accepte qu'un seul choix par prestation (durée ou profil), d'où deux prestations de séance. Le client choisit « Étudiant, sportif d'un club partenaire » ou « Salarié, indépendant, dirigeant, sportif d'un club non partenaire ». Les anciennes prestations « COACHING ENTREPRISE » (200 €) et « PRÉPARATION MENTALE COLLECTIVE SPORTIFS » (40 €, patinoire) ont été supprimées. Toutes les prestations proposent Avignon, Drôme et visio ; paiement en ligne ou sur place.
- Drôme ajoutée sur le site le 13/12/2026 (accueil, Préparation mentale, page Réservation) ; la copie locale de la page Réservation reprend les 8 prestations Wix.

## Liaison du site à Wix (13 décembre 2026)

- Client Headless créé par Sabine dans Wix (Paramètres › Paramètres de Headless › Créer un nouveau client). ID client : `b9e184a6-d7d0-4a4c-8f2e-48b66c6fe614` (public, pas secret).
- Testé par Claude avec cet ID : le blog (6 articles) et les 8 prestations viennent bien de Wix.
- Code corrigé : prestations dans l'ordre de Wix, sans photo (cartes homogènes) ; bouton « Réserver » transmis à Wix avec l'identifiant de la prestation (sans lui, Wix refusait) ; « Me contacter » pour les ateliers et le coaching entreprise (pas de réservation en ligne).
- **Bloquant avant de mettre l'ID client dans Netlify** : Wix envoie les clients vers ses pages de réservation sur www.epsilonbysabine.com, qui affiche maintenant le site Netlify. Il faut changer le « Domaine des pages Wix » (Paramètres de Headless › Gérer les URL › Gérer le domaine) vers une adresse servie par Wix, par exemple un sous-domaine `reservation.epsilonbysabine.com`.
- Wix ne propose pas d'option « sous-domaine » simple dans Domaines (menus « … » et « Ajouter un domaine existant » vérifiés). Solution retenue pour l'instant : réservation par téléphone. Réglage `onlineBooking = false` dans `src/config/site.ts` : les boutons des 4 prestations individuelles deviennent « Appeler le 06.70.79.24.63 ». À passer à `true` quand les pages Wix auront leur propre adresse.
- **Netlify, crédits épuisés (13/12/2026)** : le forfait gratuit fonctionne avec des crédits mensuels ; chaque publication en consomme. Après de nombreuses publications, Netlify a suspendu les nouvelles publications jusqu'au prochain cycle de facturation (le site reste en ligne, dans sa dernière version, qui contient toutes les modifications du 13/12). Pour économiser : `netlify.toml` ne republie plus quand seuls docs/ ou le README changent, et les modifications du site seront regroupées.
- Variable `PUBLIC_WIX_CLIENT_ID` créée par Sabine dans Netlify (Gérer › Keys and secrets), non secrète, le 13/12/2026. Elle sera prise en compte à la prochaine publication, dès que Netlify aura de nouveau des crédits : à vérifier ce jour-là (blog et prestations venant de Wix). Le site étant construit à l'avance, un nouvel article publié dans Wix n'apparaît qu'après un nouveau déploiement.

## Formulaire de contact (13 décembre 2026)

- Le bloc Contact (en bas de la plupart des pages, cible des boutons « Me contacter ») contient un formulaire : nom, e-mail, téléphone (facultatif), message. Il passe par **Netlify Forms** (plus besoin de formulaire Wix ; `@wix/forms` retiré). La page d'où vient le message est jointe. Anti-spam : champ piège invisible. Page `/merci` si le JavaScript est désactivé.
- À faire par Sabine dans Netlify, **avant** la prochaine publication : Gérer › Forms › activer la détection des formulaires (« Enable form detection »). Après la publication : ajouter une notification par e-mail sur le formulaire « contact » vers epsilonbysabine@gmail.com.
- Bouton « Copier l'adresse » à côté de l'e-mail, e-mail aussi dans le bas de page.

## Reste à faire

- Vérifier dans Search Console que le sitemap passe en « Opération effectuée » et que l'icône Epsilon remplace l'ancienne icône Wix.
- Netlify : ajouter www.epsilonbysabine.com dans « Other addresses » si ce n'est pas fait.
- Passer le dépôt GitHub en privé.
- Fiche Google et LinkedIn : lien epsilonbysabine.com, bandeau LinkedIn.
- Relier Wix (identifiant client OAuth dans Netlify › Keys and secrets › `PUBLIC_WIX_CLIENT_ID`) (Wix Blog et Wix Bookings sont prêts depuis le 13/12/2026).

- Demander des avis Google (objectif 15 dans l'année) ; envoyer les nouveaux en capture pour les ajouter au site.
- Clubs partenaires : noms et logos à fournir pour la page Préparation mentale.
- Annuaires (coach-de-sport.com, Superprof, Malt…) : remplacer « Epsilon Coaching » et l'ancien site par « Epsilon by Sabine » et le nouveau site.
- Wix Bookings : mettre les nouveaux tarifs entreprises (140 €/h, 500 € la demi-journée, 900 € la journée).

- Wix Bookings, prestation « Préparation mentale collective étudiants » : retirer les horaires (mardi et jeudi 9h30-12h, déroulé heure par heure) ; durée 2 h au lieu de 2 h 30 (sous-titre et première phrase) ; garder la liste « Durant ces différents ateliers vous apprendrez… ». Déjà fait dans la copie locale du site.

- Visibilité : un seul site (pas plusieurs). Priorités conseillées : fiche Google Business Profile, avis Google, un article de blog par mois, liens depuis clubs, IMT, annuaires, presse locale, réseaux sociaux. Claude peut rédiger la fiche Google et un message type pour demander des avis.
- Photos manquantes : Entretien professionnel (entretien en tête-à-tête) et Ateliers chez vous (atelier dans un salon).

- Habillage : **version chaleureuse**, seule version du site (`src/styles/humain.css`).
- **Mise en ligne (prévue par Sabine, à midi)** :
  1. Netlify : netlify.com > Sign up > Continuer avec GitHub > Add new site > Import an existing project > GitHub > dépôt `site-epsilon`, branche `claude/epsilon-wix-headless-bsnt7h` > Deploy (le reste est réglé par `netlify.toml`). Vérifier sur l'adresse provisoire `….netlify.app` et l'envoyer à Claude pour contrôle.
  2. Wix : Paramètres > Paramètres Headless > Créer une application OAuth > copier l'identifiant client ; dans Netlify, Site configuration > Environment variables > `PUBLIC_WIX_CLIENT_ID`, puis relancer un déploiement. Sans lui, la réservation en ligne ne marche pas.
  3. Avant la bascule : mettre à jour Wix Bookings (nouveaux prix, Profil de performance, atelier parents).
  4. Domaine : Netlify > Domain management > Add a domain > `www.epsilonbysabine.com`, puis faire les réglages DNS indiqués chez le registraire du domaine (Wix ou autre). Garder l'abonnement Wix (blog, réservations).
- Créer l'application OAuth dans Wix (Paramètres > Paramètres Headless) et fournir l'**identifiant client** ; autoriser le domaine du site dans cette application.
- Facultatif : formulaire Wix Forms pour le contact (identifiant du formulaire).
- Dans Wix Bookings : mettre l'entretien de 30 min à 0 €, renommer « Pack découverte » (ou « Bilan de vos ressources ») en « Profil de performance ».
- Dans Wix Bookings : mettre les nouveaux prix ; créer l'atelier parents (4 thèmes) et les ateliers sportifs (30 €) ; corriger ou supprimer la prestation « coaching-entreprise » qui annonce un entretien de 30 min offert.
- Accroche de la page Préparation mentale : à choisir. Proposition recommandée : « À compétence égale, la différence se fait par le mental. La préparation mentale développe vos ressources pour performer avec régularité : dans votre métier, votre sport ou vos études, au quotidien comme lors des échéances importantes. »
- Atelier parents : valider les points rédigés par Claude pour chaque thème.
- Bouton « Prendre rendez-vous » du menu : identique sur les pages entreprises, à changer ?
- Entretien de parcours professionnel : ajouter le texte de loi exact avec son lien officiel (Légifrance, article L6315-1 du Code du travail, ou Service-Public). Légifrance bloque les accès automatiques : Sabine doit fournir le lien (et l'extrait à citer).
- Article « Partiels de janvier » : choisir une photo libre de droits (Unsplash ou Pexels) et l'envoyer ; la recherche automatique sur Unsplash a été refusée.
- **Dépôt GitHub public** : le passer en privé (Settings › General › Danger Zone › Change visibility). L'historique contient l'ancienne version de l'autotest.
- Page Tarifs : la ligne du Bilan indique encore « séance de restitution compris » ; à retirer et mettre le prix sur deux lignes ?
- Environnement Claude : Unsplash, Légifrance et Service-Public ont été ajoutés aux adresses autorisées ; à retirer si inutiles.
- Photos à utiliser plus tard : 6 photos d'un atelier en extérieur avec un groupe (sous les arbres, tableau de papier), rangées dans Google Drive › « Epsilon by Sabine » › « Photos pour le site (à utiliser plus tard) ». Pistes : pages Entreprises (cohésion d'équipe), Ateliers, Formations. Visages floutés sauf celui de Sabine (versions « visages floutés », prêtes à publier) ; les originaux sont dans le sous-dossier « Originaux non floutés (ne pas publier) ».

## Audios de préparation mentale (page `/audios`, en ligne sur le site)

Disponibles **au premier trimestre 2027** (décision du 13/12/2026 ; annonce corrigée sur le site et dans l'article Wix « Partiels de janvier »). Sabine enregistre elle-même les audios.

- 12 thèmes, environ 1 heure chacun, chacun en 3 niveaux (débutant, intermédiaire, confirmé) : Objectifs, Respiration et cohérence cardiaque, Dialogue interne, Imagerie mentale, Posture, Routine de performance, Confiance en soi et estime de soi, Motivation, Gestion des émotions, Concentration et attention, Relaxation, Méditation.
- Formule **Audios** : test fait seul, pas de séance incluse (sauf besoin) ; peut déboucher sur un accompagnement.
- Formule **Audios + suivi** (4 mois) : séance d'1 h 30 par téléphone (tests), audios choisis selon les résultats, point de 30 min à 2 mois, séance de clôture de 30 min. Prix = audios + 210 € (étudiant, sportif club partenaire : 3 h à 70 €) ou + 270 € (salarié : 3 h à 90 €), 30 min d'analyse comprises.
- Bonus audio avec leurs outils, sans le mot « petit » (ex. routine respiratoire du soir, ~10 min, carré magique + cohérence cardiaque).
- Extrait gratuit : e-mail demandé (pour l'instant via un e-mail pré-rempli).
- Autotest : **plus publié sur le site** (risque de copie). Il est envoyé par e-mail à qui le demande (bouton « Recevoir l'autotest par e-mail »). Le texte complet est dans un document privé Google Drive « Autotest – Audios de préparation mentale (réservé) », dossier « Epsilon by Sabine ». À terme : formulaire Wix + e-mail automatique.
- Thèmes présentés par des questions, en 3 familles (Se préparer, Se maîtriser, Performer), sans détail de méthode. Mention « protégés par le droit d'auteur » en bas de la page.
- Audios personnels, non transmissibles.
- Prix : **19 € l'audio, 50 € le pack de 3 audios au choix**.
- La page n'affiche plus la note « Le suivi représente 3 heures de mon temps… TVA non applicable » sous la formule Audios + suivi.
- Photo de la page : mer calme au crépuscule (`audios-mer.jpg`, photo de Sabine), dans « Comment ça marche ». La photo de hockey a été retirée de cette page (pas cohérente) ; elle reste dans l'Album photos.
- **À fournir** : outil de vente sécurisé (Wix : programme en ligne réservé aux membres, ou abonnement) ; formulaire d'inscription pour l'extrait gratuit.
