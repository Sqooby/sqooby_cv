export interface ProjectFeature {
  title: string
  description: string
}

export interface ProjectTechGroup {
  label: string
  items: string[]
}

export interface ProjectImage {
  src: string
  alt: string
  caption?: string
  device: 'desktop' | 'mobile'
  /** Screenshot already includes a phone mockup — render without our own frame */
  framed?: boolean
  /** Aspect ratio for desktop shots, defaults to 16 / 10 */
  ratio?: string
}

export interface ProjectStat {
  value: string
  label: string
}

export interface Project {
  id: string
  slug: string
  title: string
  description: string
  image: string
  technologies: string[]
  liveUrl?: string
  liveLabel?: string
  githubUrl?: string
  featured: boolean
  // Detail page
  category: string
  tagline: string
  role: string
  client: string
  period: string
  platform: string
  overview: string[]
  features: ProjectFeature[]
  stack: ProjectTechGroup[]
  gallery: ProjectImage[]
  stats?: ProjectStat[]
  learnings: string[]
}

export const projectsData: Project[] = [
  {
    id: '8',
    slug: 'wedding-pages',
    title: 'Serca dwa',
    description:
      'Platforma SaaS do tworzenia stron ślubnych. Pary młode budują własną stronę w wizualnym kreatorze, zbierają RSVP i zarządzają gośćmi, a każda para dostaje własną subdomenę.',
    image: '/images/projects/wedding-pages.jpg',
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'Prisma', 'PostgreSQL', 'Cloudflare'],
    liveUrl: 'https://sercadwa.com',
    liveLabel: 'sercadwa.com',
    featured: true,
    category: 'Aplikacja webowa · SaaS',
    tagline:
      'Multi-tenant SaaS: wizualny kreator stron ślubnych, system RSVP i zarządzanie gośćmi, z jedną subdomeną dla każdej pary.',
    role: 'Full-stack Developer (cały projekt)',
    client: 'Serca dwa (projekt własny)',
    period: '2026',
    platform: 'Web',
    overview: [
      'Wedding Pages to platforma, na której pary młode budują własne strony ślubne w wizualnym kreatorze. Do tego dochodzi system RSVP i zarządzanie gośćmi. Każda para dostaje własną subdomenę.',
      'Jedno wdrożenie obsługuje wszystkie strony. Wildcard DNS kieruje ruch spod każdej subdomeny do tej samej aplikacji, para jest rozpoznawana po nagłówku Host, a middleware Next.js robi rewrite na odpowiednią stronę. Treść strony serwuje publiczny endpoint snapshotu.',
      'Projekt zbudowałem samodzielnie, od monorepo ze współdzielonymi typami, przez warstwowy backend i kreator, po infrastrukturę i wdrożenia na środowiska dev i produkcyjne.',
    ],
    features: [
      {
        title: 'Wizualny kreator stron',
        description:
          'Para składa własną stronę ślubną w edytorze, ze stanem kreatora w Zustand i gotowymi szablonami stron.',
      },
      {
        title: 'RSVP i goście',
        description:
          'System potwierdzania obecności i zarządzanie listą gości, z formularzami opartymi o React Hook Form i Zod.',
      },
      {
        title: 'Subdomena dla każdej pary',
        description:
          'Wildcard DNS, rozpoznawanie pary po nagłówku Host, rewrite w middleware Next.js i publiczny endpoint snapshotu strony.',
      },
      {
        title: 'Branding i SEO',
        description:
          'Własny system brandingu (komponenty SVG, generowanie rastrów) oraz osobne OG i SEO dla każdej pary.',
      },
      {
        title: 'E-maile transakcyjne',
        description: 'Wiadomości transakcyjne wysyłane z backendu w odpowiedzi na akcje użytkowników.',
      },
      {
        title: 'Bezpieczeństwo',
        description:
          'JWT (access i refresh), bcrypt, rate limiting, allowlista CORS, Helmet oraz walidacja Zod na każdej granicy.',
      },
    ],
    stack: [
      {
        label: 'Frontend',
        items: ['Next.js 16 (App Router)', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'React Hook Form', 'Zod'],
      },
      { label: 'Backend', items: ['Node.js', 'Express', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'Redis'] },
      {
        label: 'Architektura',
        items: ['Monorepo (npm workspaces)', 'Współdzielone typy', 'routes → controllers → services', 'Centralna obsługa błędów'],
      },
      {
        label: 'Infrastruktura',
        items: ['Cloudflare Workers (OpenNext)', 'Cloudflare R2', 'Railway', 'GitHub Actions'],
      },
      { label: 'Bezpieczeństwo', items: ['JWT', 'bcrypt', 'Rate limiting', 'CORS', 'Helmet'] },
    ],
    gallery: [
      { src: '/images/projects/wedding-pages.jpg', alt: 'Strona główna Serca dwa', caption: 'Strona główna Serca dwa', device: 'desktop' },
      { src: '/images/projects/wedding-pages/wasza-chwila.jpg', alt: 'Sekcja Wasza chwila na stronie Serca dwa', caption: 'Wasza chwila: wszystko w jednym miejscu', device: 'desktop' },
      { src: '/images/projects/wedding-pages/rsvp.jpg', alt: 'Sekcja RSVP i opinie par', caption: 'RSVP: lista gości uzupełnia się sama', device: 'desktop' },
      { src: '/images/projects/wedding-pages/realizacje.jpg', alt: 'Przykładowe realizacje stron ślubnych', caption: 'Przykładowe realizacje: trzy szablony', device: 'desktop' },
      { src: '/images/projects/wedding-pages/cennik.jpg', alt: 'Cennik: pakiety Gold i Platinium', caption: 'Cennik: dwa pakiety', device: 'desktop' },
      { src: '/images/projects/wedding-pages/mobile-start.jpg', alt: 'Strona główna na telefonie', caption: 'Wersja mobilna', device: 'mobile' },
      { src: '/images/projects/wedding-pages/mobile-cennik.jpg', alt: 'Cennik na telefonie', caption: 'Cennik na telefonie', device: 'mobile' },
    ],
    learnings: [
      'Projektowanie multi-tenant SaaS, w którym jedno wdrożenie obsługuje wiele subdomen.',
      'Architektura monorepo ze współdzielonymi typami i warstwowym backendem.',
      'Wdrożenia na Cloudflare Workers z OpenNext oraz na Railway, z osobnymi środowiskami dev i produkcyjnym.',
      'Walidacja Zod na każdej granicy systemu i uwierzytelnianie JWT.',
    ],
  },
  {
    id: '9',
    slug: 'careermatch',
    title: 'CareerMatch',
    description:
      'Usługa, która z CV kandydata robi krótką listę ofert pracy z linkami do oryginalnych ogłoszeń. Silnik zbiera oferty z portali i stron kariery firm, filtruje je pod profil i ocenia.',
    image: '/images/projects/careermatch.jpg',
    technologies: ['Node.js', '.NET 8', 'React', 'TypeScript', 'PostgreSQL', 'Railway'],
    liveUrl: 'https://careermatch.pl',
    liveLabel: 'careermatch.pl',
    featured: true,
    category: 'Aplikacja webowa · Rekrutacja',
    tagline:
      'Wgraj CV, a dostaniesz listę pasujących ofert z kilku portali i stron kariery firm, bez duplikatów i z ostrzeżeniami o podejrzanych ogłoszeniach.',
    role: 'Full-stack Developer (cały projekt)',
    client: 'CareerMatch (projekt własny)',
    period: '2026',
    platform: 'Web',
    overview: [
      'CareerMatch (repozytorium scan-offert) zaczęło się jako ręczny skan ofert dla znajomych, który zajmował około godziny na klienta. Dziś to usługa, w której kandydat wgrywa CV, poprawia proponowany profil i po około minucie dostaje krótką listę ofert z linkami do oryginalnych ogłoszeń. Aplikuje sam, usługa niczego nie wysyła za niego.',
      'Sercem jest silnik w Node.js: pobiera oferty z portali (justjoin.it, nofluffjobs, praca.pl, aplikuj.pl, infopraca.pl, egospodarka) oraz ze stron kariery firm w dziesięciu systemach rekrutacyjnych, usuwa duplikaty, filtruje je regułami i ocenia najlepsze. Wokół niego działają API w ASP.NET Core z PostgreSQL, worker z kolejką zadań w bazie i panel klienta w React.',
      'Projekt zbudowałem samodzielnie, od silnika i modelu danych, przez API, worker i panel, po trzy środowiska (dev, staging, produkcja) z automatycznym wdrażaniem.',
    ],
    features: [
      {
        title: 'Profil z CV',
        description:
          'PDF albo wklejony tekst jest czytany regułowo, bez usług AI, a użytkownik poprawia proponowane frazy, poziom, widełki, języki i wykluczenia.',
      },
      {
        title: 'Wiele źródeł naraz',
        description:
          'Portale IT i ogólne oraz strony kariery firm (Traffit, Lever, Greenhouse, Ashby, Workable i inne), ze wspólnym formatem oferty i deduplikacją.',
      },
      {
        title: 'Filtr i ranking',
        description:
          'Filtr wstępny po lokalizacji, trybie pracy, poziomie, widełkach i wykluczeniach, z podanym powodem odrzucenia oraz opcjonalna ocena 1–5 z uzasadnieniem.',
      },
      {
        title: 'Czerwone flagi',
        description:
          'Wykrywanie ofert-pułapek, ukrytego pracodawcy, starych ogłoszeń i „zdalnej” pracy z biurem w opisie.',
      },
      {
        title: 'Raporty',
        description: 'Raport w Markdown i PDF oraz historia skanów, dzięki której klient widzi, które oferty są nowe.',
      },
      {
        title: 'Konta i limity',
        description:
          'Logowanie, plan darmowy z limitem wyszukiwań, panel admina i bezpiecznik kosztów skanów.',
      },
    ],
    stack: [
      { label: 'Silnik i worker', items: ['Node.js 22 (ESM)', 'Kolejka zadań w PostgreSQL', 'Playwright (PDF)', 'node:test'] },
      { label: 'API', items: ['ASP.NET Core (.NET 8)', 'EF Core', 'Npgsql / PostgreSQL', 'OpenAPI', 'Sentry', 'xUnit + Testcontainers'] },
      { label: 'Frontend', items: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query'] },
      { label: 'Infrastruktura', items: ['Railway', 'Cloudflare Pages', 'GitHub Actions', 'Trzy środowiska: dev / stage / prod'] },
    ],
    gallery: [
      { src: '/images/projects/careermatch.jpg', alt: 'Strona główna CareerMatch', caption: 'Strona główna CareerMatch', device: 'desktop' },
      { src: '/images/projects/careermatch/jak-to-dziala.jpg', alt: 'Sekcja Jak to działa', caption: 'Trzy kroki: CV, profil, szukanie', device: 'desktop' },
      { src: '/images/projects/careermatch/wynik.jpg', alt: 'Przykładowy wynik z ostrzeżeniem o ukrytym pracodawcy', caption: 'Przykładowy wynik z ostrzeżeniem', device: 'desktop' },
      { src: '/images/projects/careermatch/mobile-start.jpg', alt: 'Strona główna na telefonie', caption: 'Wersja mobilna', device: 'mobile' },
      { src: '/images/projects/careermatch/mobile-wynik.jpg', alt: 'Przykładowy wynik na telefonie', caption: 'Wynik na telefonie', device: 'mobile' },
    ],
    learnings: [
      'Budowanie usługi od ręcznego procesu do samoobsługowego produktu z kontami, limitami i panelem admina.',
      'Integracja z wieloma niejednorodnymi źródłami danych i ich normalizacja do jednego formatu.',
      'Projektowanie kolejki zadań w PostgreSQL oraz kontraktu API w OpenAPI.',
      'Wdrożenia na trzy środowiska z bramkami CI i bezpiecznymi migracjami bazy.',
    ],
  },
  {
    id: '0',
    slug: 'onkoradar',
    title: 'OnkoRadar',
    description:
      'Aplikacja mobilna Flutter stworzona dla Wellysa. OnkoRadar to kompleksowe narzędzie wspierające pacjentów onkologicznych w codziennym monitorowaniu zdrowia.',
    image: '/images/projects/onkoradar.jpg',
    technologies: ['Flutter', 'Dart', 'Firebase', 'BLoC', 'Stripe'],
    liveUrl: 'https://apps.apple.com/pl/app/wellysa-asystent/id6751268147?l=pl',
    liveLabel: 'App Store',
    featured: true,
    category: 'Aplikacja mobilna · HealthTech',
    tagline:
      'Osobisty asystent zdrowia: profil prewencyjny, zalecenia badań, wyniki z laboratorium i ocena ryzyka nowotworowego w jednej aplikacji na iOS i Androida.',
    role: 'Mobile Developer (Flutter)',
    client: 'Wellysa',
    period: '2024 — obecnie',
    platform: 'iOS · Android',
    overview: [
      'OnkoRadar to aplikacja mobilna Wellysa, która pomaga użytkownikom świadomie dbać o zdrowie i zmniejszać ryzyko chorób nowotworowych. Użytkownik wypełnia ankietę o stylu życia i historii chorób w rodzinie, a aplikacja buduje jego profil prewencyjny i wskazuje badania dopasowane do wieku, płci i czynników ryzyka.',
      'Badania można kupić bezpośrednio w aplikacji, wybrać punkt pobrań na mapie, a po realizacji wyniki z laboratorium trafiają do aplikacji razem z raportem podpisanym przez lekarza. Do tego dochodzą wizyty, genogram rodzinny, baza wiedzy i powiadomienia push.',
      'Pracuję nad aplikacją w zespole IT8 — od nowych modułów, przez integracje z backendem i płatnościami, po testy automatyczne i pipeline CI/CD z trzema środowiskami (dev / stage / prod).',
    ],
    features: [
      {
        title: 'Profil prewencyjny',
        description:
          'Wieloetapowe ankiety zdrowotne i preferencje profilu, na podstawie których system wylicza indywidualne zalecenia badań.',
      },
      {
        title: 'Wyniki badań',
        description:
          'Wyniki z laboratorium z normami i wizualizacją odchyleń, historia pobrań oraz raporty PDF do podglądu i udostępnienia.',
      },
      {
        title: 'Zakup badań i płatności',
        description:
          'Pakiety badań kupowane w aplikacji przez Stripe, kody zaproszeń i obsługa regulaminów produktów.',
      },
      {
        title: 'Mapa punktów pobrań',
        description:
          'Google Maps z geolokalizacją i wyszukiwarką adresów — użytkownik wybiera najbliższy punkt i umawia wizytę.',
      },
      {
        title: 'Genogram i diagnostyka',
        description:
          'Historia chorób w rodzinie w formie genogramu oraz moduł diagnostyczny oceniający ryzyko onkologiczne.',
      },
      {
        title: 'Bezpieczeństwo i powiadomienia',
        description:
          'Logowanie Firebase Auth, odblokowanie biometrią (Face ID / odcisk palca), walidacja PESEL i powiadomienia push.',
      },
    ],
    stack: [
      { label: 'Mobile', items: ['Flutter 3.29', 'Dart', 'FVM', 'Material', 'l10n (PL / EN)'] },
      {
        label: 'Architektura',
        items: ['BLoC / Cubit', 'Clean Architecture', 'get_it + injectable', 'freezed', 'json_serializable'],
      },
      {
        label: 'Backend i dane',
        items: ['Firebase Auth', 'Cloud Firestore', 'Cloud Functions', 'Retrofit / REST', 'gRPC'],
      },
      {
        label: 'Integracje',
        items: ['Stripe', 'Google Maps', 'Geolocator', 'FCM Push', 'Crashlytics', 'Analytics', 'local_auth'],
      },
      {
        label: 'Jakość i CI/CD',
        items: ['bloc_test', 'mocktail', 'Golden tests', 'Integration tests', 'GitHub Actions'],
      },
    ],
    gallery: [
      {
        src: '/images/projects/onkoradar.jpg',
        alt: 'Strona Wellysa z podglądem wyników badań krwi w aplikacji',
        caption: 'Wyniki badań z normami i oznaczeniem odchyleń',
        device: 'desktop',
      },
      {
        src: '/images/projects/onkoradar/landing.jpg',
        alt: 'Landing page Osobisty Asystent Zdrowia Wellysa',
        caption: 'Osobisty Asystent Zdrowia — punkt wejścia do aplikacji',
        device: 'desktop',
      },
      {
        src: '/images/projects/onkoradar/prevention.jpg',
        alt: 'Sekcja System prewencji nowej generacji',
        caption: 'Profil prewencyjny i zalecenia badań',
        device: 'desktop',
      },
      {
        src: '/images/projects/onkoradar/mobile.jpg',
        alt: 'Wellysa na ekranie telefonu',
        caption: 'Widok mobilny',
        device: 'mobile',
      },
    ],
    stats: [
      { value: '3', label: 'Środowiska: dev / stage / prod' },
      { value: '240+', label: 'Plików testów' },
      { value: '25+', label: 'Modułów (cubitów)' },
    ],
    learnings: [
      'Utrzymanie dużej aplikacji produkcyjnej z wieloma flavorami i publikacją do App Store i Google Play.',
      'Projektowanie modułów w BLoC z wstrzykiwaniem zależności i generowaniem kodu.',
      'Pisanie testów jednostkowych, widgetowych, golden i integracyjnych oraz pilnowanie ich w CI.',
      'Praca z danymi medycznymi — walidacja, bezpieczeństwo i jasna prezentacja wyników.',
    ],
  },
  {
    id: '6',
    slug: 'amic-energy',
    title: 'AMIC Energy PL',
    description:
      'Aplikacja programu lojalnościowego AMIC Club dla sieci stacji paliw AMIC Energy. Kupony na paliwo, punkty, mapa stacji i cyfrowa karta klubowa.',
    image: '/images/projects/amic.jpg',
    technologies: ['Flutter', 'Dart', 'BLoC', 'Google Maps', 'Firebase'],
    liveUrl: 'https://apps.apple.com/pl/app/amic-energy-pl/id1508101560?l=pl',
    liveLabel: 'App Store',
    featured: true,
    category: 'Aplikacja mobilna · Program lojalnościowy',
    tagline:
      'Karta AMIC Club zawsze przy sobie: kupony rabatowe na paliwo i do sklepu, punkty, katalog nagród i mapa stacji w całej Polsce.',
    role: 'Flutter Developer',
    client: 'AMIC Polska',
    period: '2025',
    platform: 'iOS · Android',
    overview: [
      'AMIC Energy PL to oficjalna aplikacja sieci stacji paliw AMIC Energy i jej programu lojalnościowego AMIC Club. Klient ma w telefonie cyfrową kartę klubową, aktywuje kupony rabatowe na paliwo i zakupy w sklepie, zbiera punkty, wymienia je na nagrody i znajduje najbliższą stację na mapie.',
      'To duża aplikacja produkcyjna z tysiącami aktywnych użytkowników i oceną 4.9 w App Store. Dołączyłem do zespołu przy jej dalszym rozwoju: dowoziłem nowe funkcje, poprawiałem najczęstsze crashe i dbałem o kolejne wydania w App Store i Google Play.',
      'Moje główne zadania to logowanie przez Facebooka, Google i Apple, odblokowywanie aplikacji biometrią, nowy ekran transakcji ze statystykami oszczędności, obsługa braku internetu, nowy onboarding oraz utrzymanie zalogowania po aktualizacji aplikacji.',
    ],
    features: [
      {
        title: 'Kupony i rabaty',
        description:
          'Kupony na paliwo i do sklepu aktywowane jednym kliknięciem lub hurtowo („Aktywuj wszystkie kupony”), plus subskrypcje.',
      },
      {
        title: 'Punkty i nagrody',
        description: 'Saldo punktów na ekranie głównym, kupony wartościowe za punkty i katalog nagród do zamówienia.',
      },
      {
        title: 'Mapa stacji',
        description:
          'Google Maps ze wszystkimi stacjami AMIC w Polsce, wyszukiwarka, filtry, geolokalizacja i nawigacja do wybranej stacji.',
      },
      {
        title: 'Cyfrowa karta klubowa',
        description: 'Karta AMIC Club z kodem kreskowym w aplikacji oraz w Apple Wallet i Google Wallet.',
      },
      {
        title: 'Transakcje i oszczędności',
        description: 'Historia transakcji i podsumowanie, ile użytkownik zaoszczędził dzięki kuponom i promocjom.',
      },
      {
        title: 'Logowanie i bezpieczeństwo',
        description:
          'Logowanie przez Facebook, Google i Apple, biometria z osobną zgodą użytkownika oraz bezpieczne przechowywanie tokenów.',
      },
    ],
    stack: [
      { label: 'Mobile', items: ['Flutter', 'Dart', 'auto_route', 'flutter_screenutil', 'Lottie', 'l10n'] },
      {
        label: 'Architektura',
        items: ['BLoC / Cubit', 'Clean Architecture', 'get_it + injectable', 'freezed', 'Retrofit + Dio'],
      },
      {
        label: 'Integracje',
        items: ['Google Maps', 'Geolocator', 'Firebase Messaging', 'Firestore', 'Apple / Google Wallet', 'Home widget'],
      },
      { label: 'Logowanie', items: ['Facebook Login', 'Google Sign-In', 'Sign in with Apple', 'local_auth', 'JWT'] },
      { label: 'Monitoring i marketing', items: ['Sentry', 'AppsFlyer', 'In-app review', 'Feature flags'] },
    ],
    gallery: [
      { src: '/images/projects/amic/login.jpg', alt: 'Ekran logowania AMIC Energy', caption: 'Logowanie społecznościowe', device: 'mobile' },
      { src: '/images/projects/amic/start.jpg', alt: 'Ekran startowy z punktami i kuponami', caption: 'Start — punkty i kupony', device: 'mobile' },
      { src: '/images/projects/amic/stations.jpg', alt: 'Mapa stacji AMIC w Polsce', caption: 'Mapa stacji', device: 'mobile' },
      { src: '/images/projects/amic/coupons.jpg', alt: 'Ekran kuponów za punkty', caption: 'Kupony za punkty', device: 'mobile' },
      { src: '/images/projects/amic/profile.jpg', alt: 'Ekran Więcej z profilem użytkownika', caption: 'Profil i ustawienia', device: 'mobile' },
    ],
    stats: [
      { value: '4.9', label: 'Ocena w App Store' },
      { value: '7500+', label: 'Ocen użytkowników' },
      { value: '60+', label: 'Moich commitów' },
    ],
    learnings: [
      'Rozwój dużej aplikacji produkcyjnej z tysiącami użytkowników bez psucia tego, co działa.',
      'Integracja logowania przez Facebook, Google i Apple oraz biometrii.',
      'Diagnozowanie crashy z Sentry i praca na kolejnych wydaniach w GitLab flow.',
    ],
  },
  {
    id: '4',
    slug: 'quizclic',
    title: 'QuizClic',
    description:
      'Aplikacja mobilna z quizami sportowymi, rankingami i nagrodami. Pełny produkt: aplikacja React Native, API w Node.js i panel administratora.',
    image: '/images/projects/quizclic.jpg',
    technologies: ['React Native', 'Expo', 'Node.js', 'PostgreSQL', 'Next.js'],
    featured: true,
    category: 'Aplikacja mobilna · Sport / Gamifikacja',
    tagline:
      'Quizy sportowe, rankingi i nagrody — codzienna Quiz Liga, tematyczne wyzwania i rywalizacja z innymi kibicami.',
    role: 'Full-stack developer (mobile, API, admin)',
    client: 'Stacknoir — zespół 5 osób',
    period: '2026',
    platform: 'iOS · Android · Web (admin)',
    overview: [
      'QuizClic to aplikacja dla kibiców sportu: codziennie można rozwiązać quiz w Quiz Lidze, zbierać punkty, piąć się w rankingu i walczyć o nagrody — od gotówki, przez konsole, po bilety na mecze. Do tego dochodzą czasowe wyzwania tematyczne (np. „Droga na Mundial 2026”) z osobnymi rankingami i nagrodami.',
      'Projekt składa się z trzech części: aplikacji mobilnej w React Native (Expo), backendu w Node.js / Express z bazą PostgreSQL oraz panelu administratora w Next.js, w którym zespół zarządza quizami, pytaniami, wyzwaniami, banerami i powiadomieniami push.',
      'Pracowałem w 5-osobowym zespole i jestem autorem największej liczby commitów w repozytorium — rozwijałem wszystkie trzy części: ekrany i logikę aplikacji, endpointy API i model danych oraz moduły panelu admina.',
    ],
    features: [
      {
        title: 'Quiz Liga',
        description:
          'Codzienny quiz na czas z punktacją, podsumowaniem wyniku, historią rozgrywek, rankingiem indywidualnym i listą nagród.',
      },
      {
        title: 'Wyzwania',
        description:
          'Tematyczne wyzwania quizowe i typerskie z zapisem, własnym regulaminem, rankingiem i pulą nagród.',
      },
      {
        title: 'Logowanie i onboarding',
        description:
          'Rejestracja e-mail z weryfikacją, Sign in with Apple, logowanie przez Facebooka, reset hasła i onboarding z profilem gracza.',
      },
      {
        title: 'Powiadomienia push',
        description:
          'Firebase Cloud Messaging, rozszerzenie Notification Service na iOS oraz kolejka wysyłek obsługiwana przez cron po stronie API.',
      },
      {
        title: 'Panel administratora',
        description:
          'Next.js-owy panel do zarządzania quizami, pytaniami, wyzwaniami, banerami, FAQ i pushami — z osobnymi sesjami adminów i logiem audytowym.',
      },
      {
        title: 'Profil gracza',
        description: 'Wybór awatara, edycja danych, FAQ i regulaminy dostępne z poziomu aplikacji.',
      },
    ],
    stack: [
      {
        label: 'Mobile',
        items: ['React Native 0.81', 'Expo SDK 54', 'Expo Router', 'TypeScript', 'Reanimated', 'EAS Build'],
      },
      { label: 'Stan i formularze', items: ['Zustand', 'React Hook Form', 'Zod', 'axios', 'expo-secure-store'] },
      {
        label: 'Backend',
        items: ['Node.js 24', 'Express 5', 'PostgreSQL 17', 'Prisma ORM', 'JWT', 'node-cache', 'Cron', 'Nodemailer'],
      },
      { label: 'Panel admina', items: ['Next.js 14', 'React', 'Tailwind CSS'] },
      {
        label: 'Integracje',
        items: ['Firebase Messaging', 'Firebase Analytics', 'Sign in with Apple', 'Facebook Login', 'Kochava'],
      },
      { label: 'Jakość i infrastruktura', items: ['Jest', 'Supertest', 'GitHub Actions', 'Docker', 'DigitalOcean', 'OWASP ZAP'] },
    ],
    gallery: [
      {
        src: '/images/projects/quizclic/banner.jpg',
        alt: 'Baner QuizClic — quizy sportowe, rankingi i nagrody',
        caption: 'Quizy sportowe, rankingi i nagrody',
        device: 'desktop',
        ratio: '1024 / 500',
      },
      { src: '/images/projects/quizclic/store-1.jpg', alt: 'Ekran wyniku quizu', caption: 'Wynik i statystyki quizu', device: 'mobile', framed: true },
      { src: '/images/projects/quizclic/store-2.jpg', alt: 'Ekran Quiz Ligi', caption: 'Quiz Liga', device: 'mobile', framed: true },
      { src: '/images/projects/quizclic/store-3.jpg', alt: 'Ekran pytania w quizie', caption: 'Pytanie na czas', device: 'mobile', framed: true },
      { src: '/images/projects/quizclic/store-4.jpg', alt: 'Ekran rankingu wyzwania', caption: 'Ranking wyzwania', device: 'mobile', framed: true },
      { src: '/images/projects/quizclic/store-5.jpg', alt: 'Ekran wyzwań', caption: 'Wyzwania', device: 'mobile', framed: true },
      { src: '/images/projects/quizclic/onboarding-1.jpg', alt: 'Ekran powitalny QuizClic', caption: 'Onboarding — powitanie', device: 'mobile' },
      { src: '/images/projects/quizclic/onboarding-2.jpg', alt: 'Ekran danych gracza', caption: 'Onboarding — profil gracza', device: 'mobile' },
      { src: '/images/projects/quizclic/onboarding-3.jpg', alt: 'Ekran zgody na powiadomienia', caption: 'Onboarding — powiadomienia', device: 'mobile' },
    ],
    stats: [
      { value: '3', label: 'Aplikacje: mobile, API, admin' },
      { value: '25', label: 'Modeli w bazie danych' },
      { value: '200+', label: 'Moich commitów' },
    ],
    learnings: [
      'Dowiezienie całego produktu end-to-end: aplikacja, API, baza i panel admina.',
      'React Native z Expo Router i publikacja przez EAS na iOS i Androida.',
      'Projektowanie modelu danych w Prisma i API z walidacją Zod.',
      'Logowanie społecznościowe, push notyfikacje i bezpieczeństwo (testy OWASP ZAP).',
    ],
  },
  {
    id: '7',
    slug: 'wtajemniczeni',
    title: 'Wtajemniczeni — Quiz Room',
    description:
      'System do pokoju quizowego na tabletach z Androidem: tablet admina prowadzi grę, gracze odpowiadają przyciskami arcade, a monitory pokazują pytania i wyniki.',
    image: '/images/projects/wtajemniczeni.jpg',
    technologies: ['Flutter', 'Dart', 'WebSocket', 'mDNS', 'Android'],
    featured: true,
    category: 'Aplikacja na tablety · Rozrywka',
    tagline:
      'Teleturniej na żywo w pokoju quizowym: kilka tabletów, przyciski arcade, monitor prowadzącego i ekrany wyników — wszystko zsynchronizowane w lokalnej sieci Wi-Fi.',
    role: 'Flutter Developer (cały projekt)',
    client: 'Wtajemniczeni — quizy i gry fabularne',
    period: '2026',
    platform: 'Android (tablety) · monitory zewnętrzne',
    overview: [
      'Wtajemniczeni to pokój z quizami i grami fabularnymi, w którym gracze rywalizują jak w teleturnieju. Każdy gracz ma swoje stanowisko z tabletem i fizycznymi przyciskami arcade, a na dużym monitorze w sali wyświetlają się pytania, odliczanie, filmy instruktażowe i wyniki.',
      'Cały system to jedna aplikacja Flutter (wewnętrznie Quisteries), która po starcie działa w wybranej roli. Tablet admina wczytuje scenariusz gry z pliku JSON, uruchamia serwer WebSocket i ogłasza się w sieci przez mDNS. Tablety graczy i monitor prowadzącego same go znajdują i łączą się z nim, a przy stanowisku gracza drugi ekran pokazuje jego nick, punkty i życia.',
      'Projekt zbudowałem samodzielnie: architekturę, komunikację sieciową, logikę wszystkich trybów gry, audio i wideo, walidację scenariuszy oraz testy.',
    ],
    features: [
      {
        title: 'Kilka trybów gry',
        description:
          'Quiz z kategoriami, quiz krokowy, zagadki z odpowiedzią wpisywaną, „Czy wciśniesz?” z życiami oraz puzzle — łączone w jednym scenariuszu.',
      },
      {
        title: 'Komunikacja w sieci lokalnej',
        description:
          'Serwer WebSocket na tablecie admina, automatyczne wykrywanie przez mDNS i synchronizacja czasu między urządzeniami.',
      },
      {
        title: 'Przyciski arcade',
        description:
          'Fizyczne przyciski podłączone przez USB, mapowane na cztery kolory odpowiedzi, plus klawiatura ekranowa do zagadek.',
      },
      {
        title: 'Monitor prowadzącego',
        description:
          'Zewnętrzny monitor z pytaniami, licznikami, filmami instruktażowymi, dźwiękami sali i finałową tablicą wyników z podium.',
      },
      {
        title: 'Ekran wyników przy stanowisku',
        description:
          'Drugi ekran podłączony do tabletu gracza, obsługiwany przez osobny silnik Fluttera i platform channel.',
      },
      {
        title: 'Scenariusze z pliku',
        description:
          'Gry definiowane w JSON z walidacją i czytelnymi komunikatami błędów, a po zakończeniu gry automatyczna wysyłka wyników e-mailem.',
      },
    ],
    stack: [
      { label: 'Aplikacja', items: ['Flutter 3.38', 'Dart 3.10', 'Provider', 'go_router', 'easy_localization'] },
      { label: 'Sieć', items: ['WebSocket (dart:io)', 'mDNS / nsd', 'JSON events & actions', 'Platform channels'] },
      { label: 'Media', items: ['flutter_soloud', 'video_player', 'Multi-display (Android)'] },
      { label: 'Jakość', items: ['flutter_test', 'mockito', 'solid_lints', 'custom_lint', 'GitHub Actions'] },
    ],
    gallery: [
      { src: '/images/projects/wtajemniczeni/start.jpg', alt: 'Ekran startowy Wtajemniczeni', caption: 'Ekran startowy tabletu gracza', device: 'desktop' },
      { src: '/images/projects/wtajemniczeni/identyfikacja.jpg', alt: 'Ekran identyfikacji kandydata', caption: 'Rejestracja gracza', device: 'desktop' },
      { src: '/images/projects/wtajemniczeni/kategorie.jpg', alt: 'Ekran wyboru obszaru wiedzy', caption: 'Wybór kategorii', device: 'desktop' },
      { src: '/images/projects/wtajemniczeni/pytanie.jpg', alt: 'Pytanie quizowe z czterema kolorowymi odpowiedziami', caption: 'Pytanie — cztery kolory jak przyciski arcade', device: 'desktop' },
      { src: '/images/projects/wtajemniczeni/odpowiedz.jpg', alt: 'Ekran z zaznaczoną odpowiedzią i nickami graczy', caption: 'Odpowiedzi graczy', device: 'desktop' },
      { src: '/images/projects/wtajemniczeni/zagadka.jpg', alt: 'Zagadka z polem tekstowym i klawiaturą', caption: 'Zagadka z odpowiedzią wpisywaną', device: 'desktop' },
      { src: '/images/projects/wtajemniczeni/wynik.jpg', alt: 'Ekran poprawnej odpowiedzi', caption: 'Wynik pytania', device: 'desktop' },
      { src: '/images/projects/wtajemniczeni/koniec.jpg', alt: 'Ekran końca testu', caption: 'Koniec gry', device: 'desktop' },
    ],
    stats: [
      { value: '4', label: 'Role: admin, gracz, prowadzący, wynik' },
      { value: '5', label: 'Trybów gry' },
      { value: '57', label: 'Plików testów' },
    ],
    learnings: [
      'Projektowanie systemu rozproszonego na kilku urządzeniach z jednym źródłem prawdy.',
      'Komunikacja w czasie rzeczywistym w sieci lokalnej bez backendu w chmurze.',
      'Obsługa sprzętu: przyciski USB, drugi wyświetlacz, dźwięk na kilku urządzeniach.',
      'Prowadzenie całego projektu samodzielnie — od architektury po wydania APK.',
    ],
  },
  {
    id: '5',
    slug: 'cutpoint',
    title: 'CutPoint — OneCut',
    description:
      'Aplikacja mobilna Flutter dla sieci salonów fryzjerskich: mapa salonów z czasem oczekiwania, zakup strzyżeń i kody QR do realizacji w salonie.',
    image: '/images/projects/cutpoint.jpg',
    technologies: ['Flutter', 'Dart', 'Google Maps', 'Laravel API'],
    featured: true,
    category: 'Aplikacja mobilna · Usługi',
    tagline:
      'Znajdź najbliższy salon, sprawdź kolejkę, kup strzyżenie z góry i pokaż kod QR na miejscu.',
    role: 'Flutter Developer',
    client: 'TRVenture Holding — OneCut Sp. z o.o.',
    period: '2024',
    platform: 'iOS · Android',
    overview: [
      'OneCut to system dla sieci salonów fryzjerskich CutPoint, działających w modelu „bez rezerwacji” — klient przychodzi, dołącza do kolejki i jest obsługiwany przez pierwszego wolnego fryzjera. System obejmuje terminal w salonie, panel menedżera, backend i aplikację mobilną dla klientów.',
      'Odpowiadałem za aplikację mobilną we Flutterze. Klient widzi na mapie salony w okolicy z adresem i średnim czasem obsługi, może kupić strzyżenie z wyprzedzeniem, a w salonie pokazuje kod QR, który realizuje usługę. W aplikacji jest też historia usług, wystawianie opinii i zarządzanie kontem.',
      'Projekt powstawał w małym zespole: dwóch programistów — ja (aplikacja Flutter) i drugi developer (backend w Laravelu i terminal w Vue) — oraz supervisor, który prowadził specyfikację i roadmapę.',
    ],
    features: [
      {
        title: 'Mapa salonów',
        description:
          'Google Maps z lokalizacją użytkownika i znacznikami salonów, plus lista salonów z wyszukiwaniem po nazwie.',
      },
      {
        title: 'Zakup strzyżenia',
        description: 'Przedpłata usługi przez sklep online osadzony w aplikacji (WebView), powiązany z kontem klienta.',
      },
      {
        title: 'Kod QR w salonie',
        description:
          'Każda opłacona usługa ma własny kod QR do pokazania w salonie; usługę można też udostępnić innej osobie.',
      },
      {
        title: 'Historia i opinie',
        description: 'Aktywne i zrealizowane usługi w jednym miejscu oraz ocena wizyty w gwiazdkach z komentarzem.',
      },
      {
        title: 'Konto użytkownika',
        description:
          'Rejestracja z potwierdzeniem e-mail, logowanie (także przez Facebooka), odzyskiwanie hasła, edycja i usunięcie konta.',
      },
      {
        title: 'Onboarding',
        description: 'Splash screen i karuzela onboardingu wprowadzająca w zasady działania salonów CutPoint.',
      },
    ],
    stack: [
      { label: 'Mobile', items: ['Flutter', 'Dart', 'Provider', 'json_serializable'] },
      {
        label: 'Integracje',
        items: ['Google Maps', 'Firebase', 'Facebook Login', 'WebView', 'QR (qr_flutter)'],
      },
      { label: 'Sieć i dane', items: ['Dio', 'http', 'REST API', 'flutter_secure_storage', 'shared_preferences'] },
      { label: 'Reszta systemu (zespół)', items: ['Laravel 10', 'Vue 3', 'Vite', 'MySQL'] },
    ],
    gallery: [],
    stats: [
      { value: '17', label: 'Ekranów aplikacji' },
      { value: '5000+', label: 'Linii kodu Dart' },
      { value: '2', label: 'Programistów w zespole' },
    ],
    learnings: [
      'Samodzielne prowadzenie aplikacji mobilnej od inicjalizacji projektu po integrację z API.',
      'Praca na mapach i geolokalizacji w Flutterze.',
      'Współpraca z backendem w Laravelu i praca według specyfikacji supervisora.',
    ],
  },
  {
    id: '1',
    slug: 'auto-serwis-costa',
    title: 'Auto Serwis Costa — Website',
    description:
      'Strona dla warsztatu samochodowego i serwisu klimatyzacji z Rzeszowa. Usługi, opinie klientów, mapa dojazdu i formularz kontaktowy.',
    image: '/images/projects/auto-serwis.jpg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'SEO'],
    liveUrl: 'https://auto-serwis-costa-website.pages.dev',
    liveLabel: 'Zobacz stronę',
    githubUrl: 'https://github.com/Sqooby',
    featured: true,
    category: 'Strona internetowa · Usługi lokalne',
    tagline:
      'Wielostronicowa wizytówka warsztatu, która ma jedno zadanie: przekonać kierowcę z Rzeszowa, żeby zadzwonił.',
    role: 'Projekt i development',
    client: 'Auto Serwis Costa — Damian Paśko',
    period: '2025',
    platform: 'Web · RWD',
    overview: [
      'Auto Serwis Costa to warsztat mechaniczny i serwis klimatyzacji w Rzeszowie. Klient potrzebował strony, która od razu buduje zaufanie i skraca drogę do telefonu — bez zbędnych podstron i z mocnym naciskiem na opinie z Google.',
      'Strona ma cztery podstrony: stronę główną z przeglądem usług, szczegółowy opis usług (klimatyzacja, mechanika, diagnostyka komputerowa, opony), opinie klientów oraz kontakt z mapą, godzinami otwarcia i formularzem.',
      'Całość jest zbudowana w Next.js z App Routerem i wyeksportowana statycznie na Cloudflare Pages — ładuje się szybko i nie wymaga serwera.',
    ],
    features: [
      {
        title: 'CTA zawsze pod ręką',
        description:
          'Numer telefonu w nawigacji i w hero, przycisk „Umów wizytę” i powtarzające się wezwania do działania w kolejnych sekcjach.',
      },
      {
        title: 'Opinie jako dowód',
        description:
          'Ocena 4.8 / 5 z 55 opinii Google wyeksponowana w hero i na osobnej podstronie z wybranymi recenzjami.',
      },
      {
        title: 'Katalog usług',
        description:
          'Cztery kategorie usług z listą konkretnych prac — od uzupełniania freonu po regenerację zawieszenia.',
      },
      {
        title: 'Kontakt i dojazd',
        description:
          'Mapa z lokalizacją warsztatu, godziny otwarcia i formularz kontaktowy z wyborem rodzaju usługi.',
      },
      {
        title: 'SEO lokalne',
        description:
          'Meta tagi i tytuły pod frazy lokalne („mechanik Rzeszów”, „klimatyzacja Rzeszów”) z oceną i adresem w tytułach stron.',
      },
      {
        title: 'Mobile-first',
        description:
          'Responsywny layout projektowany od telefonu, bo właśnie z niego większość klientów szuka mechanika.',
      },
    ],
    stack: [
      { label: 'Framework', items: ['Next.js 16', 'React 19', 'App Router', 'Static Export'] },
      { label: 'Język i style', items: ['TypeScript', 'Tailwind CSS', 'PostCSS', 'Montserrat / Open Sans'] },
      { label: 'Hosting', items: ['Cloudflare Pages'] },
    ],
    gallery: [
      {
        src: '/images/projects/auto-serwis/hero.jpg',
        alt: 'Hero strony Auto Serwis Costa',
        caption: 'Hero z oceną Google, numerem telefonu i kluczowymi usługami',
        device: 'desktop',
      },
      {
        src: '/images/projects/auto-serwis/why.jpg',
        alt: 'Sekcja Dlaczego klienci wybierają Costa',
        caption: 'Argumenty zaufania i zaplecze techniczne',
        device: 'desktop',
      },
      {
        src: '/images/projects/auto-serwis/services.jpg',
        alt: 'Sekcja usług warsztatu',
        caption: 'Karty usług z listą konkretnych prac',
        device: 'desktop',
      },
      {
        src: '/images/projects/auto-serwis/reviews.jpg',
        alt: 'Sekcja opinii klientów',
        caption: 'Opinie klientów z Google',
        device: 'desktop',
      },
      {
        src: '/images/projects/auto-serwis/mobile.jpg',
        alt: 'Strona Auto Serwis Costa na telefonie',
        caption: 'Widok mobilny',
        device: 'mobile',
      },
    ],
    stats: [
      { value: '4', label: 'Podstrony' },
      { value: '4.8', label: 'Ocena w Google' },
      { value: '55', label: 'Opinii klientów' },
    ],
    learnings: [
      'Projektowanie strony pod konwersję (telefon), a nie pod „ładny wygląd”.',
      'Statyczny eksport Next.js i wdrożenie na Cloudflare Pages.',
      'Podstawy SEO lokalnego dla małej firmy usługowej.',
    ],
  },
  {
    id: '2',
    slug: 'szklane-wspomnienia',
    title: 'Szklane Wspomnienia — Website',
    description:
      'Strona portfolio dla fotografii oranżerii i sesji w szklarniach. Botaniczny, edytorski design z galerią, ofertą i formularzem kontaktowym.',
    image: '/images/projects/szklarnia.jpg',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Web Design'],
    liveUrl: 'https://szklarnia-website.pages.dev',
    liveLabel: 'Zobacz stronę',
    githubUrl: 'https://github.com/Sqooby',
    featured: true,
    category: 'Strona internetowa · Fotografia',
    tagline:
      'Światło. Szkło. Wspomnienia. — spokojna, edytorska strona dla fotografii w oranżeriach i ogrodach botanicznych.',
    role: 'Projekt i development',
    client: 'Szklane Wspomnienia',
    period: '2025',
    platform: 'Web · RWD',
    overview: [
      'Szklane Wspomnienia to marka fotograficzna specjalizująca się w sesjach w oranżeriach, szklarniach i ogrodach botanicznych. Strona miała oddać klimat tych miejsc: światło przechodzące przez szkło, zieleń i ciepłe, naturalne kolory.',
      'Zamiast frameworka wybrałem czysty HTML, CSS i JavaScript — strona jest lekka, nie ma kroku budowania i otwiera się nawet bezpośrednio z pliku. Całość to ponad 1600 linii kodu napisanych od zera.',
      'Strona prowadzi odwiedzającego przez historię marki, portfolio sesji i ofertę aż do formularza kontaktowego.',
    ],
    features: [
      {
        title: 'Edytorska typografia',
        description:
          'Cormorant Garamond w nagłówkach i Lato w treści — klasyczny, „magazynowy” charakter pasujący do fotografii.',
      },
      {
        title: 'Botaniczna paleta',
        description:
          'Krem, leśna zieleń i terakota zdefiniowane jako zmienne CSS, łatwe do zmiany w jednym miejscu.',
      },
      {
        title: 'Animacje przy scrollu',
        description:
          'Sekcje i zdjęcia pojawiają się płynnie dzięki IntersectionObserver, bez żadnych zewnętrznych bibliotek.',
      },
      {
        title: 'Interaktywne dekoracje',
        description:
          'Szklane tafle i elementy botaniczne w hero reagują na ruch myszy, a tło ma delikatny efekt parallax.',
      },
      {
        title: 'Portfolio z kategoriami',
        description:
          'Siatka zdjęć z nakładkami i kategoriami: romantyczne chwile, zieleń, światło i cienie, sesje zimowe.',
      },
      {
        title: 'Formularz z walidacją',
        description: 'Formularz kontaktowy z walidacją po stronie klienta i czytelnymi komunikatami.',
      },
    ],
    stack: [
      { label: 'Frontend', items: ['HTML5', 'CSS3', 'Vanilla JavaScript'] },
      { label: 'Techniki', items: ['CSS Variables', 'IntersectionObserver', 'Parallax', 'Flexbox / Grid'] },
      { label: 'Typografia i hosting', items: ['Google Fonts', 'Cloudflare Pages'] },
    ],
    gallery: [
      {
        src: '/images/projects/szklarnia/hero.jpg',
        alt: 'Hero strony Szklane Wspomnienia',
        caption: 'Hero z animowanym logo i szklanymi taflami',
        device: 'desktop',
      },
      {
        src: '/images/projects/szklarnia/about.jpg',
        alt: 'Sekcja Uchwycone w szkle',
        caption: 'Historia marki',
        device: 'desktop',
      },
      {
        src: '/images/projects/szklarnia/services.jpg',
        alt: 'Sekcja usług',
        caption: 'Oferta: sesje, fotografia eventowa, fine art prints',
        device: 'desktop',
      },
      {
        src: '/images/projects/szklarnia/contact.jpg',
        alt: 'Sekcja kontaktowa z formularzem',
        caption: 'Formularz kontaktowy',
        device: 'desktop',
      },
      {
        src: '/images/projects/szklarnia/mobile.jpg',
        alt: 'Strona Szklane Wspomnienia na telefonie',
        caption: 'Widok mobilny',
        device: 'mobile',
      },
    ],
    stats: [
      { value: '0', label: 'Zależności i frameworków' },
      { value: '5', label: 'Sekcji strony' },
      { value: '1600+', label: 'Linii kodu od zera' },
    ],
    learnings: [
      'Budowanie dopracowanych animacji bez bibliotek — samo CSS i IntersectionObserver.',
      'Dobór typografii i koloru pod konkretną markę i nastrój zdjęć.',
      'Pisanie strony, którą klient może edytować bez narzędzi developerskich.',
    ],
  },
  {
    id: '3',
    slug: 'lets-dance',
    title: 'Dance School Management App',
    description:
      "Aplikacja mobilna Flutter Let's Dance do zarządzania szkołą tańca. Kursy, wydarzenia, instruktorzy i aktualności szkół w jednym miejscu.",
    image: '/images/projects/dance-app.jpg',
    technologies: ['Flutter', 'Dart', 'Firebase', 'REST API'],
    featured: true,
    category: 'Aplikacja mobilna · Lifestyle',
    tagline:
      'Wszystkie kursy, wydarzenia, warsztaty i instruktorzy tańca w jednej aplikacji — dla tancerzy i szkół tańca.',
    role: 'Junior Flutter Developer',
    client: "ItMesh — Let's Dance",
    period: '2023 — 2024',
    platform: 'iOS · Android',
    overview: [
      "Let's Dance to aplikacja łącząca szkoły tańca z tancerzami. Szkoły publikują kursy, wydarzenia i aktualności, a użytkownicy przeglądają ofertę w swoim mieście, filtrują zajęcia po poziomie i zapisują się na nie.",
      'Nad aplikacją pracowałem w ItMesh jako Junior Flutter Developer. Rozwijałem nowe ekrany i funkcje, integrowałem je z REST API i Firebase oraz dokumentowałem projekt.',
      'To był mój pierwszy duży projekt komercyjny w zespole — praca z code review, GitHubem i realnymi użytkownikami.',
    ],
    features: [
      {
        title: 'Tablica aktualności',
        description:
          'Feed z nowościami od obserwowanych szkół: nowe kursy, warsztaty i wydarzenia ze zdjęciami i opisem.',
      },
      {
        title: 'Świat taneczny',
        description:
          'Katalog szkół tańca, kursów, sal tanecznych, instruktorów, DJ-ów i wydarzeń w jednym miejscu.',
      },
      {
        title: 'Kursy z filtrami',
        description:
          'Lista zajęć z filtrowaniem po mieście i poziomie (otwarty, początkujący, średnio zaawansowany, zaawansowany).',
      },
      {
        title: 'Grafik zajęć',
        description: 'Dzień, godzina i prowadzący przy każdym kursie — szybki podgląd, kiedy i z kim są zajęcia.',
      },
      {
        title: 'Profil użytkownika',
        description: 'Konto użytkownika z jego zajęciami i ustawieniami.',
      },
      {
        title: 'Komunikacja ze szkołą',
        description: 'Powiadomienia i informacje od szkoły trafiają bezpośrednio do uczniów.',
      },
    ],
    stack: [
      { label: 'Mobile', items: ['Flutter', 'Dart', 'Material'] },
      { label: 'Backend i dane', items: ['Firebase', 'REST API'] },
      { label: 'Praca zespołowa', items: ['GitHub', 'Code review', 'Dokumentacja'] },
    ],
    gallery: [
      {
        src: '/images/projects/dance-app.jpg',
        alt: "Strona aplikacji Let's Dance z trzema ekranami aplikacji",
        caption: "Strona projektu Let's Dance",
        device: 'desktop',
      },
      {
        src: '/images/projects/dance-app/phone-1.jpg',
        framed: true,
        alt: 'Ekran tablicy aktualności',
        caption: 'Tablica aktualności',
        device: 'mobile',
      },
      {
        src: '/images/projects/dance-app/phone-2.jpg',
        framed: true,
        alt: 'Ekran Świat taneczny',
        caption: 'Świat taneczny',
        device: 'mobile',
      },
      {
        src: '/images/projects/dance-app/phone-3.jpg',
        framed: true,
        alt: 'Ekran listy kursów z legendą poziomów',
        caption: 'Kursy z filtrami poziomu',
        device: 'mobile',
      },
    ],
    learnings: [
      'Pierwszy projekt komercyjny w zespole: code review, GitHub flow i dokumentacja.',
      'Integracja aplikacji Flutter z REST API i Firebase.',
      'Budowanie list, filtrów i nawigacji dla dużej ilości treści.',
    ],
  },
]

export function getProjectBySlug(slug: string) {
  return projectsData.find((p) => p.slug === slug)
}
