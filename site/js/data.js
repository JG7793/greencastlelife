/* ==========================================================================
   Greencastle Life — configuration, copy and content
   Everything a non-developer may need to change lives in this file.
   Copy is plain strings grouped per page so a second language (for example
   Spanish) can be added later by supplying a parallel COPY object.
   In headlines, *asterisks* mark the single italic accent word.
   ========================================================================== */
(function () {
  'use strict';

  var CONFIG = {
    /* Member login and every "Join" link point here. Change once the portal is live. */
    PORTAL_URL: '#begin',
    /* Public address of the site, used for canonical and Open Graph URLs. Confirm before launch. */
    SITE_URL: 'https://www.greencastlelife.com',
    /* DEVELOPMENT ONLY. While true, an unconnected submitIntake() / subscribeNewsletter()
       logs its payload to the console and shows the confirmation, labelled as a preview.
       Set to false at launch: an unconnected form then shows an honest failure message. */
    DEV_MODE: true,
    /* Where the intake and newsletter are sent once connected (email delivery + database). */
    /* Address shown on the Privacy and Terms pages for questions and privacy requests. Fill in before launch. */
    CONTACT_EMAIL: 'greencastle.life@gmail.com', CONTACT_PHONE: '(305) 907-4477', CONTACT_TEL: '+13059074477', CONTACT_PLACE: 'Miami Shores, FL',
    INTAKE_ENDPOINT: '',
    NEWSLETTER_ENDPOINT: '',
    /* Social profiles. A link is only rendered when its address is filled in. */
    SOCIAL: { Instagram: '', LinkedIn: '' },
    /* The in-home image (onlocation-home.png, served as WebP) and its loop for "Arranged around you". */
    ONLOCATION_IMAGE: 'assets/img/onlocation-home.webp',
    ONLOCATION_VIDEO: 'assets/video/video-onlocation-home.mp4'
  };

  var A = 'assets/';
  var IMG = {
    a: A + 'img/keyframe-a-arrival.webp',
    b: A + 'img/keyframe-b-doors-open.webp',
    c: A + 'img/keyframe-c-courtyard.webp',
    d: A + 'img/keyframe-d-arches.webp',
    e: A + 'img/keyframe-e-membership-arch.webp',
    velvet: A + 'img/texture-velvet-seal.webp',
    corporate: A + 'img/corporate-hotel.webp',
    onlocation: CONFIG.ONLOCATION_IMAGE || A + 'img/world-wellness.webp',
    door: { beauty: A + 'img/door-beauty.webp', wellness: A + 'img/door-wellness.webp', longevity: A + 'img/door-longevity.webp', travel: A + 'img/door-travel.webp', sustainability: A + 'img/door-sustainability.webp', lifestyle: A + 'img/door-lifestyle.webp' },
    side: { beauty: A + 'img/side-beauty.webp', wellness: A + 'img/side-wellness.webp', longevity: A + 'img/side-longevity.webp', travel: A + 'img/side-travel.webp', sustainability: A + 'img/side-sustainability.webp', lifestyle: A + 'img/side-lifestyle.webp' },
    stackHotel: A + 'img/stack-hotel.webp', stackWater: A + 'img/stack-water.webp', stackGarden: A + 'img/stack-garden.webp',
    band: A + 'img/band-companies.webp', hotelSuite: A + 'img/hotel-suite.webp',
    aboutHero: A + 'img/about-hero.webp', aboutApproach: A + 'img/about-approach.webp', aboutPartners: A + 'img/about-partners.webp', aboutPlace: A + 'img/about-place.webp', aboutPhilosophy: A + 'img/about-philosophy.webp', aboutTable: A + 'img/about-table.webp', sideAffiliate: A + 'img/side-affiliate.webp',
    zealRhythm: A + 'img/zeal-rhythm.webp', zealMoments: A + 'img/zeal-moments.webp'
  };
  var IMG_M = {
    a: A + 'mobile/keyframe-a-arrival-9x16.webp',
    b: A + 'mobile/keyframe-b-doors-open-9x16.webp',
    c: A + 'mobile/keyframe-c-courtyard-9x16.webp',
    d: A + 'mobile/keyframe-d-arches-9x16.webp',
    e: A + 'mobile/keyframe-e-membership-arch-9x16.webp'
  };
  var VID = {
    idle: A + 'video/video-a-idle.mp4',
    e: A + 'video/video-e-membership.mp4',
    corporate: A + 'video/video-corporate.mp4',
    onlocation: CONFIG.ONLOCATION_VIDEO
  };
  var VID_M = {
    idle: A + 'mobile/video-a-idle-9x16.mp4',
    e: A + 'mobile/video-e-membership-9x16.mp4'
  };
  var THUMB = function (name) { return A + 'thumb/' + name + '.webp'; };

  /* ---------------------------------------------------------------- worlds */
  var WORLDS = [
    {
      id: 'beauty', name: 'Beauty', num: '01',
      title: ['Beauty,', 'at your *door*.'],
      foot: 'The confidence of feeling like yourself.',
      promise: 'Nails, hair, brows, lashes and makeup, by artists we trust.',
      alt: 'A woman with an immaculate neutral manicure resting against a sunlit plaster wall by the water',
      intro: [
        'The best hands in Miami are rarely the easiest to reach. Your concierge knows who they are, and when they are available.',
        'A standing manicure every other Thursday. A colorist before a trip. A makeup artist in your suite at six. You ask once. We keep it going.'
      ],
      moment: 'The same artist, the same standard, wherever the *day* takes you.',
      categories: ['Nails', 'Women’s hair', 'Men’s grooming', 'Brows', 'Lashes', 'Makeup'],
      onLocation: true, list: true,
      chips: ['Nails', 'Hair', 'Brows and lashes', 'Makeup', 'Men’s grooming']
    },
    {
      id: 'wellness', name: 'Wellness', num: '02',
      title: ['Wellness,', 'without the *rush*.'],
      promise: 'Skin, body, movement and mind. Time that is entirely yours.',
      alt: 'A linen-draped treatment table in an open-air pavilion beside a reflecting pool',
      intro: [
        'An hour that is properly yours is hard to protect. We protect it for you.',
        'Facials, massage, private Pilates, a quiet session of breathwork. Booked around your week, with practitioners who remember how you like things.'
      ],
      moment: 'Slow is something you can *schedule*.',
      categories: ['Facials and skin', 'Spa and body', 'Fitness and movement', 'Mind and wellbeing'],
      onLocation: true, list: true,
      chips: ['Facials', 'Massage and body', 'Fitness', 'Mindfulness']
    },
    {
      id: 'longevity', name: 'Longevity', num: '03',
      title: ['Longevity,', 'well *arranged*.'],
      promise: 'Health, recovery and aesthetics, arranged through our partner providers.',
      alt: 'A dark stone plunge pool and a glowing cedar sauna at dawn, surrounded by palms',
      intro: [
        'Miami has remarkable clinics and practitioners. Knowing which one, and getting the appointment, is the difficult part.',
        'Your concierge makes the introduction and handles the calendar. Everything in this world is arranged through our partner providers, and every conversation about your care stays between you and them.'
      ],
      moment: 'We open the door. Your provider takes it from *there*.',
      categories: ['Health and longevity', 'Aesthetics and med spa'],
      onLocation: false, list: true,
      note: 'Every service in this world is arranged through our partner providers. Greencastle Life is not a medical provider and does not give medical advice.',
      chips: ['Recovery and longevity programs', 'Aesthetics']
    },
    {
      id: 'travel', name: 'Travel', num: '04',
      title: ['Travel,', 'already *handled*.'],
      promise: 'Jets, yachts, villas and tables. Tell us where. We take it from there.',
      alt: 'The bow of a classic wooden yacht anchored off a private cay at sunset',
      intro: [
        'The trips people remember are the ones where nothing needed fixing.',
        'Tell your concierge where you would like to be, and roughly when. We come back with the route, the room and the table, and someone to call while you are away.'
      ],
      moment: 'You choose the horizon. We take care of the *way*.',
      categories: ['Travel concierge'],
      onLocation: false, list: true,
      note: 'Travel is arranged by request. Tell your concierge what you have in mind and we will come back to you personally.',
      chips: ['Private travel', 'Villas and yachts', 'Experiences abroad']
    },
    {
      id: 'sustainability', name: 'Sustainability', num: '05',
      title: ['Considered luxury,', 'conscious *choices*.'],
      foot: 'Greencastle Life · A life beautifully lived',
      promise: 'Partners, places and materials, chosen with care.',
      alt: 'A kitchen garden of herbs and citrus under a slatted timber pergola in morning light',
      intro: [
        'Living well should not cost the place we live in.',
        'This world is less a list of services than a way of choosing. It runs through every other room in the house.'
      ],
      moment: 'Care is not a category. It is how we *choose*.',
      categories: [],
      onLocation: false, list: false,
      principles: [
        ['Partners', 'We look for providers who treat their people well and take care with what they use.'],
        ['Places', 'Where we can, we choose venues and stays that look after their surroundings.'],
        ['Materials', 'Fewer disposables. Better products. Less that is thrown away after one use.'],
        ['Giving', 'Our charity sponsors help Greencastle give back to the community that hosts us.']
      ],
      chips: ['Conscious choices across every service']
    },
    {
      id: 'lifestyle', name: 'Curated lifestyle', num: '06',
      title: ['Lifestyle,', 'taken *care* of.'],
      promise: 'Private dining, celebrations and the everyday, taken care of.',
      alt: 'A long lantern-lit dinner table set beside a reflecting pool at dusk',
      intro: [
        'Some evenings deserve a long table under the trees. Most days simply need to run well.',
        'A chef on Friday. A stylist before the gala. A gift that arrives on the day. Your concierge keeps the details, so you can keep the time.'
      ],
      moment: 'The table is set. All that is missing is *you*.',
      categories: ['Lifestyle concierge', 'Nutrition and dining', 'Events and celebrations'],
      onLocation: true, list: true,
      chips: ['Private dining', 'Events and celebrations', 'Everyday concierge']
    }
  ];
  WORLDS.forEach(function (w) {
    w.route = 'worlds-' + w.id;
    w.path = '/worlds/' + w.id;
    w.img = A + 'img/world-' + w.id + '.webp';
    w.thumb = THUMB('world-' + w.id);
    w.video = A + 'video/video-' + w.id + '.mp4';
  });

  /* -------------------------------------------------------------- services
     The launch menu, from Greencastle_Life_Services_Menu.docx (including Joy's
     additions), regrouped into the six worlds. "Cut and style" appears once
     under Women's hair and once under Men's grooming.
     Fields: [name, one-line description, at home or hotel (1/0), arranged]
     arranged: 'c' Book with your concierge · 'p' Through our partner · 'r' By request
     Descriptions and the at-home flags are a first draft for Joy to confirm.
     Longevity rows carry service names only, by design. Never add prices. */
  var MENU = {
    beauty: {
      'Nails': [
        ['Classic manicure and pedicure', 'Shape, cuticle care and polish, done properly.', 1, 'c'],
        ['Gel and gel-X manicure', 'Long-wear color and extensions with a clean finish.', 1, 'c'],
        ['Spa and luxury manicure and pedicure', 'An unhurried ritual with soak, scrub and massage.', 1, 'c'],
        ['Nail art and custom design', 'From a single fine line to a full set, drawn by hand.', 1, 'c'],
        ['In-home or in-suite nail service', 'A complete nail station, set up wherever you are.', 1, 'c']
      ],
      'Women’s hair': [
        ['Cut and style', 'A precise cut, finished the way you actually wear it.', 1, 'c'],
        ['Blowout and silk press', 'Smooth, lasting shape before a dinner or a week of meetings.', 1, 'c'],
        ['Color, highlights and balayage', 'Color work with a specialist colorist.', 0, 'c'],
        ['Keratin and smoothing treatments', 'With stylists who do this every day.', 0, 'c'],
        ['Updos and special-event styling', 'Styling for the evening, the ceremony or the camera.', 1, 'c'],
        ['Hair extensions', 'Length and fullness, matched and fitted by a specialist.', 0, 'c'],
        ['Body wave and perm', 'Curl and movement, reshaped by a specialist.', 0, 'c']
      ],
      'Men’s grooming': [
        ['Men’s cut and style', 'A sharp cut, at the chair or at home.', 1, 'c'],
        ['Barbering, beard trim and hot-towel shave', 'Traditional barbering, brought to you.', 1, 'c'],
        ['Color, highlights and gray blending', 'Subtle color work that looks like nothing was done.', 0, 'c'],
        ['Shaved head treatment', 'A close shave and care for the scalp.', 1, 'c'],
        ['Scalp and hair treatment', 'A focused treatment with a specialist.', 0, 'c'],
        ['Scalp and shoulder massage', 'Twenty quiet minutes, added to any appointment.', 1, 'c'],
        ['Gentlemen’s manicure and pedicure', 'Clean, natural and discreet.', 1, 'c']
      ],
      'Brows': [
        ['Brow shaping', 'Wax, thread or tweeze, shaped to your face.', 1, 'c'],
        ['Brow tint', 'A soft tint for definition.', 1, 'c'],
        ['Brow lamination', 'Brushed up, set and lasting.', 0, 'c'],
        ['Microblading', 'Fine, hair-like strokes by a specialist artist.', 0, 'p']
      ],
      'Lashes': [
        ['Classic, hybrid and volume extensions', 'Applied lash by lash, to the fullness you prefer.', 0, 'c'],
        ['Lash fills', 'Regular upkeep, kept on your calendar.', 0, 'c'],
        ['Lash lift and tint', 'A natural lift and a deeper color.', 0, 'c']
      ],
      'Makeup': [
        ['Event and evening makeup', 'Ready for the room, and still you.', 1, 'c'],
        ['Bridal makeup and trials', 'The trial, the morning itself and the touch-ups.', 1, 'c'],
        ['Editorial and photoshoot makeup', 'On-set artistry for shoots and campaigns.', 1, 'c']
      ]
    },
    wellness: {
      'Facials and skin': [
        ['Signature custom facial', 'Built around your skin on the day.', 1, 'c'],
        ['HydraFacial', 'With a certified provider.', 0, 'p'],
        ['Dermaplaning', 'A smooth, fresh finish.', 0, 'c'],
        ['Chemical peels', 'Arranged with a licensed skin specialist.', 0, 'p'],
        ['LED light therapy', 'Added to a facial or booked on its own.', 0, 'c'],
        ['Microcurrent and sculpting facial', 'A hands-on sculpting facial before an occasion.', 0, 'c'],
        ['Lymphatic drainage facial', 'Light, rhythmic and calm.', 1, 'c'],
        ['Microneedling', 'Arranged with a licensed provider.', 0, 'p'],
        ['Men’s facial', 'Skincare designed for him.', 1, 'c'],
        ['Skin analysis and personalized regimen', 'A clear look at your skin, and a routine to match.', 0, 'c'],
        ['Microdermabrasion', 'A polished, even finish.', 0, 'c']
      ],
      'Spa and body': [
        ['Massage', 'Swedish, deep tissue, hot stone, lymphatic, or for two.', 1, 'c'],
        ['Body wraps and scrubs', 'Full-body treatments in a spa setting.', 0, 'c'],
        ['Spray tan', 'An even, natural color, applied at home.', 1, 'c'],
        ['Waxing and laser hair removal', 'Arranged with specialists we trust.', 0, 'p']
      ],
      'Fitness and movement': [
        ['Personal training', 'One-to-one sessions, at home or in a studio.', 1, 'c'],
        ['Private Pilates and yoga', 'Private practice, on the mat or the reformer.', 1, 'c'],
        ['Stretch therapy', 'Assisted stretching between training days or flights.', 1, 'c']
      ],
      'Mind and wellbeing': [
        ['Meditation and breathwork', 'Guided sessions, in person, at your pace.', 1, 'c'],
        ['Life and wellness coaching', 'A steady, private conversation with a coach.', 1, 'c']
      ]
    },
    longevity: {
      'Health and longevity': [
        ['Executive physicals', '', 0, 'p'],
        ['Comprehensive lab panels and biomarker testing', '', 0, 'p'],
        ['Full-body MRI screening', '', 0, 'p'],
        ['Hormone panels', '', 0, 'p'],
        ['Body composition (DEXA, InBody)', '', 0, 'p'],
        ['IV vitamin and hydration therapy', '', 0, 'p'],
        ['NAD+ therapy', '', 0, 'p'],
        ['Hormone optimization (BHRT, TRT)', '', 0, 'p'],
        ['Medical weight management (GLP-1 programs)', '', 0, 'p'],
        ['Hyperbaric oxygen therapy', '', 0, 'p'],
        ['Cryotherapy', '', 0, 'p'],
        ['Red light and infrared therapy', '', 0, 'p'],
        ['Concierge doctor and specialist referrals', '', 0, 'p'],
        ['Appointment scheduling and records coordination', '', 0, 'p']
      ],
      'Aesthetics and med spa': [
        ['Botox and neurotoxins', '', 0, 'p'],
        ['Fillers (lips, cheeks, jawline)', '', 0, 'p'],
        ['Laser resurfacing', '', 0, 'p'],
        ['Body sculpting (CoolSculpting, Emsculpt)', '', 0, 'p'],
        ['Body contouring treatment and massage', '', 0, 'p']
      ]
    },
    travel: {
      'Travel concierge': [
        ['Custom itinerary design', 'A journey drawn around how you like to travel.', 0, 'r'],
        ['Luxury hotels, villas and resorts', 'The right room, and the right person to greet you.', 0, 'r'],
        ['Private jet charter', 'On your schedule, from the airfield nearest you.', 0, 'r'],
        ['First-class and business-class flights', 'Routes and seats, handled.', 0, 'r'],
        ['Yacht charter', 'A day off the cays or a week at sea.', 0, 'r'],
        ['Airport VIP meet and greet, fast track and lounge access', 'A calm way through the airport.', 0, 'r'],
        ['Private chauffeur and car service', 'A driver waiting, wherever you land.', 0, 'r'],
        ['Restaurant reservations worldwide', 'The table you had in mind.', 0, 'r'],
        ['Wellness retreats and spa resorts', 'Time away, with a purpose.', 0, 'r'],
        ['24/7 trip support', 'Someone to call, at any hour, while you are away.', 0, 'r']
      ]
    },
    lifestyle: {
      'Lifestyle concierge': [
        ['Restaurant, nightlife and event reservations', 'Tables, doors and seats, arranged.', 0, 'c'],
        ['Gifting and personal shopping', 'Thoughtful, wrapped and on time.', 0, 'c'],
        ['Wardrobe styling', 'A stylist for a season, a trip or a single evening.', 1, 'c'],
        ['Home services coordination', 'Cleaning, staffing and maintenance, quietly managed.', 1, 'c']
      ],
      'Nutrition and dining': [
        ['Nutrition consults and meal planning', 'A plan that fits your week.', 1, 'c'],
        ['Private chef', 'Dinner for two or a table of twenty, at home.', 1, 'c'],
        ['Meal delivery coordination', 'Good food at your door, on your schedule.', 1, 'c']
      ],
      'Events and celebrations': [
        ['Birthday, anniversary and milestone planning', 'The occasion, planned from first idea to last guest.', 0, 'c'],
        ['Bridal party glam packages', 'Hair, makeup and nails for the whole party, on location.', 1, 'c']
      ]
    }
  };
  var ARRANGED = { c: 'Book with your concierge', p: 'Through our partner', r: 'Request through your concierge' };
  var SERVICES = [];
  Object.keys(MENU).forEach(function (wid) {
    Object.keys(MENU[wid]).forEach(function (cat) {
      MENU[wid][cat].forEach(function (s) {
        SERVICES.push({ world: wid, cat: cat, name: s[0], desc: s[1], home: !!s[2], arranged: ARRANGED[s[3]] });
      });
    });
  });

  /* ------------------------------------------------------------------ copy */
  var COPY = {
    common: {
      begin: 'Begin',
      invite: 'Request an invitation',
      memberPricing: 'Member pricing',
      atHome: 'At home or hotel',
      enter: 'Enter',
      next: 'Next',
      skip: 'Skip to content',
      nav: { worlds: 'Worlds', services: 'Services', membership: 'ZEAL', companies: 'Companies & Hotels', about: 'About', login: 'Member login', menu: 'Menu', close: 'Close' },
      preview: 'Preview mode. Nothing has been sent.'
    },
    footer: {
      tagline: 'Living well, made effortless.',
      foot: 'A life, considered.',
      newsLabel: 'Occasional notes from the estate',
      newsPlaceholder: 'Email address',
      newsThanks: 'Thank you. You are on the list.',
      newsError: 'Please enter a valid email address.',
      newsFail: 'We could not add you just now. Please try again in a moment.',
      location: 'Miami Shores, FL · By appointment',
      illustrative: 'Imagery is illustrative.',
      legal: '© 2026 Greencastle Life LLC'
    },
    home: {
      title: 'Greencastle Life | Private lifestyle concierge membership, Miami',
      desc: 'A private lifestyle concierge membership in Miami. Beauty, wellness, longevity, travel and extraordinary experiences, arranged around you by one personal concierge.',
      hero: {
        label: ['01', 'The arrival'],
        h: ['Live with', '*intention*.'],
        quote: 'The most meaningful luxury is the freedom to live in a way that feels like you.',
        sub: 'Beauty, wellness, longevity and travel, brought together for you.',
        cta2: 'See the six worlds', cta3: 'ZEAL membership', cue: 'Scroll to explore', skip: 'Skip intro'
      },
      welcome: {
        label: ['02', 'Discover our world'],
        h: ['Welcome *in*.'],
        line: 'Travel, fitness and cultural experiences, with longevity and wellness at heart.',
        tags: ['Beauty and wellness providers', 'Boutique hospitality', 'Journeys worth making'],
        foot: 'Rooted in Miami. Open to the world.'
      },
      rooms: { hint: 'Choose a door to step inside', hintTouch: 'Tap a door to step inside' },
      worlds: { label: ['03', 'Six worlds'], h: ['Six rooms,', 'one *door*.'], foot: 'Six pathways. Your own way through.' },
      arranged: {
        label: ['04', 'Brought together for you'],
        h: ['Wherever or however', 'you *arrive*.'],
        foot: 'Personal by nature. Thoughtful by design. Extraordinary in experience.',
        lead: 'Most of what we arrange comes to you. Home, hotel, office, or somewhere on the water.',
        steps: [
          ['Tell us how you live', 'A two-minute introduction. What you love, where you are, how often you would like us.'],
          ['Your concierge arranges everything', 'One person learns your preferences and books each service with partners we have vetted.'],
          ['You simply arrive', 'Or we do. The right people, in the right place, at the time you chose.']
        ],
        places: [
          ['At home', 'Your residence, set up and cleared away.'],
          ['At your hotel', 'In your suite, coordinated with the front desk.'],
          ['On the water', 'Aboard your yacht or a charter, docked or at sea.'],
          ['In the garden', 'Outdoor settings at your home, villa or a partner’s estate.']
        ],
        note: 'Eligible members can have services brought to them. Packages are encouraged: a morning of beauty, a week of wellness, a whole weekend away.'
      },
      membership: {
        label: ['05', 'ZEAL membership'],
        kicker: 'ZEAL \u2014 A private membership by Greencastle Life',
        enter: 'Enter ZEAL',
        h: ['A membership', 'that *knows* you.'],
        benefits: [
          ['A personal concierge', 'One person for everything, who remembers how you like it done.'],
          ['Member rates across every world', 'Preferred pricing with every partner we work with.'],
          ['Private experiences and events', 'Evenings, tables and journeys kept for members and their guests.']
        ],
        note: 'Membership levels are set out inside ZEAL. Dues are shared personally.'
      },
      companies: {
        label: ['06', 'Companies & Hotels'],
        h: ['For teams and guests', 'who expect *more*.'],
        p: 'Corporate memberships bring Greencastle to your people, and let hotel partners offer our services to their guests, on site.',
        link: 'For companies and hotels'
      },
      begin: {
        label: ['08', 'Begin'],
        h: ['Tell us how', 'you *live*.'],
        foot: 'Your next chapter starts with a conversation.',
        p: 'Not sure how to make it all come together beautifully? Let’s do it together. It takes about two minutes.'
      }
    },
    world: {
      label: 'World',
      introLabel: 'The room',
      servicesLabel: 'Signature services',
      servicesH: ['A few things', 'we do *often*.'],
      fullMenu: 'See the full menu',
      onLocH: ['Available at home,', 'hotel or *office*.'],
      onLocP: 'Most services in this world can come to you. Your concierge will confirm what is possible where you are.',
      beginH: ['Begin with', '*{world}*.'],
      beginP: 'Open your introduction with this world already chosen.',
      principlesLabel: 'Care, without compromise',
      principlesH: ['Practiced', '*quietly*.'],
      draft: 'Draft for Joy to confirm'
    },
    /* Signature experiences: Greencastle's own service collection. Edited in the site editor (content/page-signature.json). */
    signature: {
      "enabled": true,
      "showPrices": false,
      "title": "Signature Experiences | Greencastle Life",
      "desc": "The Greencastle Life signature collection: scalp, hair, skin and longevity rituals and private experiences, composed by your concierge in Miami.",
      "label": [
        "01",
        "The private atelier"
      ],
      "h": [
        "Signature",
        "*experiences*."
      ],
      "lead": "Distinctive, personalized beauty rituals and curated wellness journeys. Thoughtfully considered, consciously delivered, unmistakably Greencastle.",
      "jump": "Jump to an atelier",
      "statusNow": "By request",
      "statusSoon": "Coming soon",
      "ctaNow": "Request this experience",
      "ctaSoon": "Ask about this experience",
      "rateNote": "Rate shared by your concierge",
      "from": "From",
      "finishingNote": "Added to a signature experience, chosen to complement it.",
      "note": "Signature experiences are arranged by request and delivered by licensed partner professionals. They are cosmetic and well-being services, not medical treatment.",
      "teaser": {
        "label": "Signature experiences",
        "h": [
          "The private",
          "*atelier*."
        ],
        "p": "Our own collection of scalp, hair, skin and longevity rituals, composed start to finish by Greencastle.",
        "cta": "See the collection"
      },
      "world": {
        "label": "Signature experiences",
        "h": [
          "Our own",
          "*rituals*."
        ],
        "cta": "See the full collection"
      },
      "begin": {
        "h": [
          "Tell us what",
          "you have in *mind*."
        ],
        "p": "Your concierge will compose the experience around you and confirm every detail personally."
      },
      "ateliers": [
        {
          "id": "crown",
          "name": "The Crown Atelier",
          "world": "beauty",
          "line": "Scalp portraits, head spa and botanical renewal."
        },
        {
          "id": "hair",
          "name": "The Hair Atelier",
          "world": "beauty",
          "line": "Bespoke cutting, color and finishing."
        },
        {
          "id": "skin",
          "name": "The Skin Atelier",
          "world": "wellness",
          "line": "Consultation, facials and advanced hydration."
        },
        {
          "id": "longevity",
          "name": "The Longevity Atelier",
          "world": "longevity",
          "line": "Sleep, vitality and well-being, thoughtfully planned."
        },
        {
          "id": "private",
          "name": "Private Experiences",
          "world": "",
          "line": "Composed journeys, at the atelier or in residence."
        },
        {
          "id": "finishing",
          "name": "Finishing Touches",
          "world": "",
          "line": "Considered additions to a signature experience."
        }
      ],
      "services": [
        {
          "name": "Crown Atlas",
          "sub": "The Personal Scalp Portrait",
          "atelier": "crown",
          "text": "A private, magnified examination of hair and scalp, combined with a thoughtful consultation around texture, hydration, styling habits and seasonal concerns. Each guest departs with a personalized cosmetic scalp-care ritual.",
          "duration": "30 min",
          "price": 75,
          "priceFrom": false,
          "comingSoon": false,
          "show": true
        },
        {
          "name": "The Root Ceremony",
          "sub": "Botanical Scalp Renewal",
          "atelier": "crown",
          "text": "An unhurried head-spa ceremony of individualized cleansing, gentle exfoliation, botanical concentrates, warm-water rituals and intentional scalp massage. Designed to leave the scalp refreshed and the hair softly replenished.",
          "duration": "75 min",
          "price": 225,
          "priceFrom": false,
          "comingSoon": false,
          "show": true
        },
        {
          "name": "Serein",
          "sub": "The Botanical Head Spa",
          "atelier": "crown",
          "text": "An immersive sanctuary of steam, sensory botanicals, slow scalp massage, nourishing hair masks and an exquisite finish. The experience begins with a personalized aromatic selection and concludes with a moment of stillness.",
          "duration": "105 min",
          "price": 345,
          "priceFrom": false,
          "comingSoon": false,
          "show": true
        },
        {
          "name": "Root Renaissance",
          "sub": "The Scalp Vitality Ritual",
          "atelier": "crown",
          "text": "Personalized care for guests concerned by changes in the appearance of hair fullness or scalp comfort: visual mapping, gentle cleansing, appropriate cosmetic scalp formulas and a written home-care plan. Not a medical hair-loss treatment.",
          "duration": "90 min",
          "price": 315,
          "priceFrom": false,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "The Luminous Crown",
          "sub": "Light & Scalp Wellness",
          "atelier": "crown",
          "text": "A noninvasive light-based scalp session using a properly selected device, accompanied by cosmetic scalp-care guidance. Any therapeutic hair-regrowth claims must match device clearance and the qualified operator’s scope.",
          "duration": "35 min",
          "price": 115,
          "priceFrom": false,
          "comingSoon": true,
          "show": false
        },
        {
          "name": "The Signature Shape",
          "sub": "Bespoke Hair Design",
          "atelier": "hair",
          "text": "A private consultation followed by precision cutting, thoughtful movement and an impeccable finish. Designed around facial features, natural texture and effortless daily wear.",
          "duration": "75 min",
          "price": 165,
          "priceFrom": true,
          "comingSoon": false,
          "show": true
        },
        {
          "name": "The Silk Departure",
          "sub": "Luxury Blowout",
          "atelier": "hair",
          "text": "A polished wash-and-style ritual with carefully chosen cleansing, a tailored conditioning veil, sculpted blow-dry and a luminous, touchable finish.",
          "duration": "50 min",
          "price": 95,
          "priceFrom": true,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "Living Color",
          "sub": "Individual Color Atelier",
          "atelier": "hair",
          "text": "Custom color selected to complement skin tone, undertones and lifestyle, with dimensional results, gentle maintenance planning and conditioning care.",
          "duration": "120 min",
          "price": 245,
          "priceFrom": true,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "Sunlit Contour",
          "sub": "Dimensional Color",
          "atelier": "hair",
          "text": "Individually painted light and shadow for radiant movement and an elegant grow-out. Consultation, application, toner and finish are composed for the guest’s hair and desired upkeep.",
          "duration": "180–240 min",
          "price": 450,
          "priceFrom": true,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "Liquid Silk",
          "sub": "High-Gloss Ritual",
          "atelier": "hair",
          "text": "A graceful ceremony of gentle cleansing, smoothing cosmetic care and reflective conditioning, ending with fluid movement and a polished luminous finish.",
          "duration": "75 min",
          "price": 195,
          "priceFrom": false,
          "comingSoon": false,
          "show": true
        },
        {
          "name": "The Integrity Ritual",
          "sub": "Advanced Hair Repair",
          "atelier": "hair",
          "text": "Tailored care for hair that feels fragile, heat-stressed or color-treated, featuring professional bond-supporting products, nourishing masks and protective finishing.",
          "duration": "90 min",
          "price": 225,
          "priceFrom": false,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "The Length Atelier",
          "sub": "Bespoke Hair Enhancements",
          "atelier": "hair",
          "text": "A discreet consultation for added fullness, dimension or length using appropriate professional hair enhancements, followed by a plan for fitting, wear and maintenance.",
          "duration": "40 min consultation",
          "price": 85,
          "priceFrom": false,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "The Skin Portrait",
          "sub": "Personal Skin Consultation",
          "atelier": "skin",
          "text": "An individualized discussion of skin priorities, daily habits, environment and visible concerns; professional imaging may inform a tailored cosmetic care pathway where appropriate.",
          "duration": "30 min",
          "price": 75,
          "priceFrom": false,
          "comingSoon": false,
          "show": true
        },
        {
          "name": "First Light",
          "sub": "Botanical Bespoke Facial",
          "atelier": "skin",
          "text": "A beautifully layered facial of gentle cleansing, tailored exfoliation, botanical hydration and slow facial massage, revealing a nourished and quietly luminous complexion.",
          "duration": "75 min",
          "price": 245,
          "priceFrom": false,
          "comingSoon": false,
          "show": true
        },
        {
          "name": "The Aquatic Veil",
          "sub": "Advanced Hydration Infusion",
          "atelier": "skin",
          "text": "A technology-led facial combining gentle hydro-exfoliation, compatible topical hydration and carefully chosen finishing serums, tailored to skin suitability.",
          "duration": "90 min",
          "price": 345,
          "priceFrom": false,
          "comingSoon": false,
          "show": true
        },
        {
          "name": "Sculptural Stillness",
          "sub": "Facial Contour Ritual",
          "atelier": "skin",
          "text": "An unhurried sequence of skilled facial massage, cooling techniques and optional professional microcurrent for suitable guests, designed to create a refreshed and deeply relaxed appearance.",
          "duration": "75 min",
          "price": 275,
          "priceFrom": false,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "Lumina",
          "sub": "The Light Edit",
          "atelier": "skin",
          "text": "A personalized facial preparation, noninvasive LED session and restorative finish, with selection governed by guest suitability and the device’s authorized indications.",
          "duration": "45 min",
          "price": 155,
          "priceFrom": false,
          "comingSoon": true,
          "show": false
        },
        {
          "name": "The Vitality Compass",
          "sub": "Personal Longevity Discovery",
          "atelier": "longevity",
          "text": "A private lifestyle consultation exploring restorative sleep, movement, recovery, everyday nourishment and personal wellness priorities. The guest receives a curated nonmedical well-being roadmap.",
          "duration": "75 min",
          "price": 235,
          "priceFrom": false,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "Circadian",
          "sub": "Restorative Sleep Ritual",
          "atelier": "longevity",
          "text": "A serene, evening-inspired journey through relaxation, breathwork, gentle botanical aromatics and practical sleep-environment guidance, offered as complementary well-being support.",
          "duration": "75 min",
          "price": 225,
          "priceFrom": false,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "The Thermal Balance",
          "sub": "Heat, Cool & Restore",
          "atelier": "longevity",
          "text": "A supervised, comfort-led sequence of warming, optional cooling and quiet recovery, personalized to guest preference and health suitability.",
          "duration": "90 min",
          "price": 275,
          "priceFrom": false,
          "comingSoon": true,
          "show": false
        },
        {
          "name": "The Biomarker Navigator",
          "sub": "Personal Health Intelligence",
          "atelier": "longevity",
          "text": "A coordinated appointment through a licensed clinical partner to discuss health priorities and whether appropriate clinical evaluation or laboratory testing is indicated.",
          "duration": "60 min",
          "price": 350,
          "priceFrom": true,
          "comingSoon": true,
          "show": false
        },
        {
          "name": "Radiant Years",
          "sub": "Bespoke Wellness Continuum",
          "atelier": "longevity",
          "text": "A six-week concierge-supported journey combining lifestyle planning, restorative beauty experiences and relevant professional referrals, with thoughtful progress reviews and a continuation plan.",
          "duration": "Six-week program",
          "price": 1250,
          "priceFrom": true,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "Crown & Canvas",
          "sub": "The Beauty Renewal",
          "atelier": "private",
          "text": "A beautifully orchestrated pairing of scalp renewal, hair conditioning, bespoke skin ritual and polished finishing, arranged around the guest’s mood and desired expression.",
          "duration": "150 min",
          "price": 495,
          "priceFrom": false,
          "comingSoon": false,
          "show": true
        },
        {
          "name": "The Whole Self",
          "sub": "Greencastle Immersion",
          "atelier": "private",
          "text": "A private half-day combining beauty, scalp care, restorative bodywork and thoughtful moments of stillness, with a personally composed sequence and botanical refreshments.",
          "duration": "180 min",
          "price": 645,
          "priceFrom": true,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "The Private Departure",
          "sub": "Travel Atelier",
          "atelier": "private",
          "text": "A pre-journey or post-travel preparation ritual combining restorative hair care, skin hydration and a bespoke edit of travel-friendly products.",
          "duration": "120 min",
          "price": 425,
          "priceFrom": false,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "Atelier in Residence",
          "sub": "Private Bespoke Service",
          "atelier": "private",
          "text": "A discreet professional team brings curated beauty and styling rituals to a residence, private suite, yacht or event, with every detail arranged by concierge.",
          "duration": "From 180 min",
          "price": 950,
          "priceFrom": true,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "Oribe First-Class Finishing Ritual",
          "sub": "",
          "atelier": "finishing",
          "text": "A considered addition to a compatible primary Greencastle experience; selected to complement the guest’s treatment rather than add unnecessary steps.",
          "duration": "15 min",
          "price": 35,
          "priceFrom": false,
          "comingSoon": true,
          "show": false
        },
        {
          "name": "Targeted Botanical Scalp Concentrate",
          "sub": "",
          "atelier": "finishing",
          "text": "A considered addition to a compatible primary Greencastle experience; selected to complement the guest’s treatment rather than add unnecessary steps.",
          "duration": "15 min",
          "price": 45,
          "priceFrom": false,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "Professional LED Enhancement",
          "sub": "",
          "atelier": "finishing",
          "text": "A considered addition to a compatible primary Greencastle experience; selected to complement the guest’s treatment rather than add unnecessary steps.",
          "duration": "20 min",
          "price": 65,
          "priceFrom": false,
          "comingSoon": true,
          "show": false
        },
        {
          "name": "Extended Head, Neck & Shoulder Ritual",
          "sub": "",
          "atelier": "finishing",
          "text": "A considered addition to a compatible primary Greencastle experience; selected to complement the guest’s treatment rather than add unnecessary steps.",
          "duration": "20 min",
          "price": 65,
          "priceFrom": false,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "Tailored At-Home Beauty Edit",
          "sub": "",
          "atelier": "finishing",
          "text": "A considered addition to a compatible primary Greencastle experience; selected to complement the guest’s treatment rather than add unnecessary steps.",
          "duration": "20 min",
          "price": 55,
          "priceFrom": false,
          "comingSoon": true,
          "show": true
        },
        {
          "name": "Curated Travel Beauty Collection",
          "sub": "",
          "atelier": "finishing",
          "text": "A considered addition to a compatible primary Greencastle experience; selected to complement the guest’s treatment rather than add unnecessary steps.",
          "duration": "Product add-on",
          "price": 75,
          "priceFrom": true,
          "comingSoon": true,
          "show": true
        }
      ]
    },
    services: {
      title: 'Services | Greencastle Life',
      desc: 'The Greencastle Life launch menu: beauty, wellness, longevity, travel and lifestyle services, arranged by your concierge at member pricing.',
      label: ['01', 'The menu'],
      h: ['Everything we', '*arrange*.'],
      lead: 'The launch menu, room by room. If you do not see it here, ask. Your concierge may well be able to arrange it.',
      search: 'Search services',
      all: 'All worlds',
      empty: ['Nothing here by that name.', 'Clear the search, or ask your concierge. Much of what we arrange is not on any list.'],
      clear: 'Clear filters',
      note: 'Longevity and aesthetic services are arranged through our partner providers. Travel is arranged by request.',
      count: function (n) { return n + (n === 1 ? ' service' : ' services'); },
      next: { label: 'ZEAL membership', h: ['One door,', 'many *rooms*.'], cta: 'Enter ZEAL' }
    },
    /* Membership levels, from Joy's membership deck. Dues are not shown: they are still to be set. */
    tiers: {
      label: 'Membership levels',
      h: ['Three ways', '*in*.'],
      lead: 'Each level builds on the one before. Your concierge will help you choose the one that fits.',
      list: [
        { name: 'Founders', kicker: 'The first invitation', line: 'Beauty and wellness access for our founding members.',
          benefits: ['Curated beauty and wellness access', 'Member event invitations', 'Booking assistance within agreed limits', 'A personal welcome consultation'] },
        { name: 'Circle Society', kicker: 'A richer calendar', line: 'Experience planning and guest privileges.',
          benefits: ['All founding membership benefits', 'Quarterly experience planning', 'Priority requests and guest privileges', 'Travel planning within an agreed scope'] },
        { name: 'Legacy', kicker: 'Entirely personal', line: 'Dedicated, personal lifestyle planning.',
          benefits: ['Shared in a private conversation'] }
      ],
      alsoLabel: 'Partnerships',
      also: [
        { name: 'Corporate Privilege', line: 'Programs for employees and their families.', cta: 'For companies and hotels', href: '#companies-and-hotels', attrs: '' },
        { name: 'Corporate Affiliates', line: 'For businesses offering services or member benefits.', cta: 'Start a conversation', href: '#begin', attrs: 'data-ctx-who="partner"' },
        { name: 'Charity Sponsors', line: 'For sponsors of charitable events and programs.', cta: 'Start a conversation', href: '#begin', attrs: '' }
      ],
      note: 'Annual dues are shared personally. Travel, treatments, tickets and supplier charges are additional unless expressly included.',
      entry: 'Not ready for membership? You are welcome to explore our services and make an inquiry.',
      entryCta: 'Explore services'
    },
    /* ZEAL: the membership, with its own black-and-gold mood. Copy is from Joy's ZEAL deck. */
    zeal: {
      title: 'ZEAL | A private membership by Greencastle Life',
      desc: 'ZEAL is a private membership by Greencastle Life. Beauty, wellbeing and journeys worth making, thoughtfully arranged around you.',
      by: 'A private membership by Greencastle Life',
      hero: { h: ['Living life', 'with *zeal*.'], p: 'Beauty, wellbeing and journeys worth making, thoughtfully arranged around you.', levels: 'See the levels' },
      member: {
        label: 'The member', h: ['A full life.', 'Very little spare *time*.'],
        p: 'For discerning professionals, founders and households who want personal attention and a trusted point of contact.',
        note: 'Starting with relationships in Miami, and journeys beyond.'
      },
      world: {
        label: 'The world of ZEAL', h: ['Four ways to', 'live *well*.'],
        list: [
          ['Beauty', 'Personal beauty planning and curated appointments.', 'worlds-beauty', 'beauty'],
          ['Wellness & fitness', 'Wellbeing routines and access to qualified providers.', 'worlds-wellness', 'wellness'],
          ['Travel', 'Tailored itineraries, stays and thoughtful details.', 'worlds-travel', 'travel'],
          ['Experiences', 'Private dining, cultural moments and celebrations.', 'worlds-lifestyle', 'lifestyle']
        ]
      },
      moments: [
        { label: 'Your rhythm', h: ['Your rhythm,', 'beautifully *considered*.'], lines: ['An appointment before an occasion.', 'A wellbeing routine that fits.', 'A little more time for yourself.'], world: 'beauty' },
        { label: 'Moments', h: ['Moments', 'worth *keeping*.'], lines: ['A villa gathering.', 'A table set just for you.', 'A journey shaped by what you love.'], world: 'lifestyle' }
      ],
      journey: { label: 'The member journey', h: ['From invitation', 'to *ease*.'] },
      standard: {
        label: 'The partner standard', h: ['Held to a', 'higher *standard*.'],
        list: [['Personal attention', 'Clear communication and reliable service.'], ['Quality & discretion', 'Thoughtful delivery and respect for member privacy.'], ['Responsible choices', 'Considered sourcing and care for people and place.']]
      },
      partner: {
        label: 'The partnership invitation', h: ['Build meaningful member', 'experiences with *ZEAL*.'],
        list: ['Beauty and wellness providers', 'Boutique hospitality and travel', 'Fitness and cultural experiences'],
        p: 'Explore a limited pilot with a clear offer, agreed service standards and measured feedback.',
        cta: 'Start a partnership conversation'
      },
      founder: { label: 'Founder & curator' },
      faqLabel: 'Questions', faqH: ['Before you', '*ask*.'],
      cta: { h: ['Request a private', '*introduction*.'], p: 'Share your interests and the level of support you would like. Your concierge will be in touch personally.' },
      next: { label: 'Services', h: ['Everything we', '*arrange*.'], cta: 'See the menu' }
    },
    membership: {
      title: 'Membership | Greencastle Life',
      desc: 'Greencastle Life membership: a personal concierge, member rates across every world, and private experiences. By invitation, in Miami.',
      hero: { label: ['01', 'Membership'], h: ['To be', '*known*,', 'everywhere.'], p: 'One relationship that opens every room in the house.' },
      story: {
        label: ['02', 'The idea'],
        h: ['Ask once.', 'We *remember*.'],
        p: ['Most services start from nothing each time. A new form, a new face, the same questions.',
            'Greencastle begins once. Your concierge learns your preferences, your people and your pace, then arranges everything from there. The longer you are with us, the less you need to say.']
      },
      how: {
        label: ['03', 'How it works'],
        h: ['Four steps,', 'then *ease*.'],
        /* The member journey, from Joy's membership deck */
        steps: [
          ['Request an invitation', 'Share your interests and the level of support you would like. It takes about two minutes.'],
          ['A private conversation', 'We talk through expectations, the scope of service and whether we are the right fit.'],
          ['A personal welcome', 'We confirm your membership terms and create your profile.'],
          ['Ongoing curation', 'We plan, arrange and refine, guided by what you tell us.']
        ]
      },
      benefits: { label: ['04', 'What members receive'], h: ['Less to manage.', 'More to *enjoy*.'] },
      corporate: {
        label: ['06', 'Companies & hotels'],
        h: ['Membership,', 'for your *people*.'],
        p: 'Companies hold corporate memberships for their teams. Hotels hold them so guests can use Greencastle services on site.',
        link: 'For companies and hotels'
      },
      charity: {
        label: ['07', 'Giving'],
        h: ['Sponsors who', 'give *back*.'],
        p: 'Charity sponsors support Greencastle’s giving in the community that hosts us. If your organization would like to take part, tell us in your introduction and we will be in touch personally.',
        link: 'Start a conversation'
      },
      faq: {
        label: ['08', 'Questions'],
        h: ['Before you', '*ask*.'],
        items: [
          ['How do I become a member?', 'Begin with the short introduction. Your concierge will contact you personally to learn more and to share the membership options that suit you.'],
          ['What does membership cost?', 'Membership options and pricing are shared personally, once we know a little about how you live. Nothing is charged through this website.'],
          ['Who provides the services?', 'Every service is delivered by an independent partner provider that Greencastle has vetted. Your concierge makes the arrangement and stays with it until it is done.'],
          ['Where do services take place?', 'Often wherever you are: at home, in your hotel, at the office, or with one of our partners. Your concierge will confirm what is possible for each service and location.'],
          ['I am only visiting Miami. Can I still use Greencastle?', 'Yes. Many of our members are visitors, and a number of services can be arranged for the length of your stay.'],
          ['How is my information handled?', 'With discretion. We ask only for what we need to arrange your services, and we never ask for medical or health details. Our Privacy Policy explains more.'],
          ['Can my company or hotel join?', 'Yes. Corporate memberships are available for teams and for hotels whose guests would like to use Greencastle services on site.']
        ]
      },
      cta: { h: ['The door', 'is *open*.'], p: 'Request an invitation and your concierge will be in touch.' },
      next: { label: 'Companies & Hotels', h: ['For teams', 'and *guests*.'] }
    },
    companies: {
      title: 'Companies & Hotels | Greencastle Life',
      desc: 'Corporate memberships from Greencastle Life: concierge services for teams and their families, and on-site services for hotel guests in Miami.',
      hero: { label: ['01', 'Companies & Hotels'], h: ['For the people', 'you look *after*.'], p: 'One corporate membership. Your team, or your guests, cared for the way members are.' },
      company: {
        label: ['02', 'For companies'],
        h: ['A benefit people', 'actually *use*.'],
        p: ['A Greencastle corporate membership gives your team a personal concierge and member rates across every world.',
            'Eligible family members can be included, so the benefit reaches home as well as the office.'],
        points: ['A concierge for your team', 'Member rates across every world', 'Eligible family members included', 'Services at the office, at home or on the road'],
        programs: ['Employee wellness programs', 'Executive perks and client gifting'],
        programsLabel: 'Corporate programs',
        cta: 'Begin as a company'
      },
      hotel: {
        label: ['03', 'For hotels'],
        h: ['Your guests,', 'our *house*.'],
        p: ['Through a corporate membership, your guests can use Greencastle services on site: a manicure in the suite, a massage before dinner, a table that was fully booked.',
            'Our concierge works alongside yours. Your guests simply see it done.'],
        points: ['Services delivered in suite or on property', 'Vetted partner providers', 'Arranged alongside your own concierge', 'A calm, discreet presence'],
        cta: 'Begin as a hotel'
      },
      /* new section: wording drafted for Joy to confirm */
      onsite: {
        label: ['04', 'On site'],
        h: ['A day, taken', '*care of*.'],
        p: 'Most corporate memberships begin with a single day. We bring the people, the set-up and the calm. You bring your team, or your guests.',
        list: [
          ['A wellness morning', 'Movement, massage and a table of fresh things, set up on your terrace or in a quiet room before the working day.'],
          ['A hospitality suite', 'Hair, makeup and grooming ahead of an event, a launch or a wedding weekend, in suite and on schedule.'],
          ['A standing day', 'The same practitioners, on the same day each month, so your people can simply plan around it.'],
          ['A welcome for guests', 'An in-suite treatment or a table secured for arriving guests, arranged alongside your own concierge.']
        ]
      },
      how: {
        label: ['05', 'How it works'],
        h: ['Simple to', '*start*.'],
        steps: [
          ['Tell us about your people', 'A short introduction: who you are, and who the membership is for.'],
          ['We shape the membership', 'Your concierge proposes the right arrangement for your team or property, personally.'],
          ['Your people simply ask', 'Members and guests reach the concierge directly. We arrange the rest.']
        ]
      },
      next: { label: 'About', h: ['Living well,', 'made *effortless*.'] }
    },
    about: {
      title: 'About | Greencastle Life',
      desc: 'The Greencastle Life approach: living well made effortless, vetted partners, privacy first, and care for people and place.',
      hero: { label: ['01', 'About'], h: ['Living well,', 'made *effortless*.'], p: 'Greencastle Life is a private lifestyle concierge membership, based in Miami.' },
      chapters: [
        { label: ['02', 'Our approach'], h: ['Time is the', 'real *luxury*.'],
          p: ['Most people who come to us are not short of options. They are short of hours, and of someone they trust to choose well on their behalf.',
              'So we do the choosing, the calling and the confirming. You tell one person what you would like, and it is arranged.'],
          quote: 'A good life should not need a project manager. That is what we are *for*.' },
        { label: ['03', 'Vetted partners'], h: ['We meet them', '*first*.'],
          p: ['Greencastle does not deliver services itself. We work with independent providers, and we are careful about who they are.',
              'We look at craft, at conduct and at consistency, and we keep listening after the introduction is made. If a partner stops meeting the standard, they stop being a partner.',
              'The standard is simple: personal attention, quality and discretion, and responsible choices.'] },
        { label: ['04', 'Privacy first'], h: ['What you share', 'stays *here*.'],
          p: ['Our members value discretion, and so do we. We ask only for what we need to arrange your services.',
              'We never ask for medical or health details. Where a service involves a licensed provider, that conversation belongs to you and to them.'],
          quote: 'Being known is a privilege. We treat it as *one*.' },
        { label: ['05', 'People and place'], h: ['Care, in every', '*direction*.'],
          p: ['Looking after members well means looking after the people who serve them, and the city that hosts us all.',
              'It shapes who we partner with, what we use, and how we give back through our charity sponsors.'] }
      ],
      founder: {
        label: ['06', 'Founder'], h: ['A personal', '*approach*.'], name: 'Joy Perez', role: 'Founder & curator', mono: 'JP',
        p: 'Joy brings her background in beauty and travel advising to a membership built around personal taste, thoughtful service and trusted relationships.',
        more: ['Greencastle Life began with a simple observation: the people she looked after did not want more choices. They wanted one person who already knew their preferences, and who would quietly take care of the rest.',
               'Today she meets every partner before a member does, and remains close to the membership itself. Each new member is welcomed personally.'],
        noteLabel: 'A note from Joy',
        note: 'I built Greencastle Life to be the introduction I would want for myself: a few trusted people, chosen with care, and one conversation to arrange it all. I look forward to welcoming you.',
        quote: 'Elevated living should feel personal, and easier to *arrange*.',
        cta: 'Speak with us'
      },
      next: { label: 'ZEAL membership', h: ['A membership', 'that *knows* you.'] }
    },
    contact: {
      title: 'Contact | Greencastle Life',
      desc: 'Speak with Greencastle Life, a private lifestyle concierge membership in Miami Shores, Florida. Call, write, or begin an introduction.',
      hero: { label: ['01', 'Contact'], h: ['Speak with', 'your *concierge*.'], p: 'Call or write, and a person will answer. If you would rather we come to you, begin an introduction and we will be in touch.' },
      ways: [['Call', 'Call or text. A person will answer.'], ['Write', 'For introductions, partnerships and press'], ['Visit', 'Private meetings by appointment']],
      begin: { label: ['02', 'Begin'], h: ['Prefer that we', '*call you*?'], p: 'Tell us a little about what you would like, and your concierge will reach out.', cta: 'Begin an introduction' }
    },
    proof: {
      label: ['07', 'Our promise'], h: ['Trusted,', '*quietly*.'],
      items: [
        ['One person who knows you', 'Your concierge learns your preferences once, and remembers them. You never explain yourself twice.'],
        ['Every partner met in person', 'No one is introduced to a member before we have met them, seen their work and experienced their service ourselves.'],
        ['Discretion, always', 'What you ask of us stays with us. Your name, your plans and your home are never shared.']
      ]
    },
    legal: {
      updated: 'Last updated December 2, 2026',
      privacy: {
        title: 'Privacy Policy | Greencastle Life', desc: 'How Greencastle Life LLC collects, uses, shares and protects personal information.',
        h: ['Privacy', '*Policy*.'],
        intro: ['Greencastle Life LLC (“Greencastle”, “we”, “us”) is a private concierge and membership company based in Miami, Florida. This policy explains what personal information we collect through this website and in the course of arranging services, how we use and share it, and the choices you have.',
                'By using this website or giving us your information, you agree to this policy. If you do not agree, please do not use the website or submit information to us.'],
        sections: [
          ['Information we collect', [
            'Information you give us. When you complete the introduction, request an invitation, join our mailing list or speak with a concierge, we collect:',
            '• Identity and contact details: your name, email address, mobile number, preferred contact method and preferred time to be reached.',
            '• Your interests and preferences: the worlds and services you are interested in, where and how often you would like services, timing, and anything you choose to write in the notes.',
            '• Membership and service details: the membership level you ask about, the people a membership is for, requests you make, appointments arranged for you, and feedback you share.',
            '• Company or hotel details, if you enquire on behalf of an organisation: its name, your role and the people the membership would serve.',
            'Information collected automatically. When you visit the website, we and our service providers may collect technical information such as your IP address, device and browser type, approximate location derived from your IP address, the pages you view, the links you use and the date and time of your visit.',
            'Information from others. We may receive information about you from partner providers who deliver a service to you, from a company or hotel that includes you in its membership, or from a member who names you as a guest.'
          ]],
          ['Health and other sensitive information', [
            'We do not ask for medical or health information through this website, and we ask you not to include it in the introduction or in notes.',
            'Some wellness, longevity and aesthetic services are delivered by licensed independent providers. Any health information needed for those services is collected and held by the provider, under the provider’s own privacy practices and legal obligations, and not by Greencastle. If you choose to share sensitive information with your concierge so that a service can be arranged, we use it only for that purpose.'
          ]],
          ['How we use information', [
            'We use personal information to:',
            '• Respond to your introduction, contact you about membership and share the options that suit you.',
            '• Arrange, confirm and follow up on the services, reservations and travel you request.',
            '• Administer memberships, including corporate and hotel memberships.',
            '• Send service messages, and, where you have agreed, occasional notes and invitations. You can opt out of marketing at any time.',
            '• Operate, secure, maintain and improve the website and our services, including measuring how the website is used.',
            '• Keep records, resolve disputes, prevent fraud or misuse, and comply with legal obligations.'
          ]],
          ['How we share information', [
            'We do not sell your personal information, and we do not share it for cross-context behavioural advertising. We share it only as follows:',
            '• Partner providers. We share what an independent provider needs to deliver a service you have requested, such as your name, contact details, location, timing and preferences.',
            '• Service providers. Companies that host the website, deliver email and messages, store records or provide analytics process information for us, under obligations to protect it and to use it only on our instructions.',
            '• Companies and hotels. If your membership is provided through an employer or a hotel, we may confirm your eligibility and report on use of the membership in general terms. We do not share the details of individual services without your agreement unless the arrangement requires it.',
            '• Legal and safety. We may disclose information when required by law, legal process or a government request, or when we believe it is necessary to protect the rights, property or safety of our members, our partners, the public or Greencastle.',
            '• Business transfers. If Greencastle is involved in a merger, sale, financing or reorganisation, information may be transferred as part of that transaction, subject to this policy.',
            'We may also share information that has been aggregated or de-identified so that it no longer identifies you.'
          ]],
          ['Calls, texts and email', [
            'If you give us a mobile number and choose to be contacted by call, text or messaging app, you agree that Greencastle may contact you that way about your introduction, your membership and the services you request. Message and data rates may apply, and message frequency varies. You can reply STOP to any text message to stop receiving texts, or tell your concierge at any time.',
            'Agreement to receive marketing messages is not a condition of membership or of any purchase. Every marketing email includes a way to unsubscribe.'
          ]],
          ['Cookies and similar technologies', [
            'The website may use cookies, local storage and similar technologies to remember your preferences, keep the website working and understand how it is used. You can set your browser to refuse cookies or to alert you when they are used; some parts of the website may not work as intended if you do. The website does not currently respond to browser “Do Not Track” signals.'
          ]],
          ['How long we keep information', [
            'We keep personal information for as long as it is needed for the purposes described in this policy: for the life of your membership or enquiry and for a reasonable period afterwards, and for longer where the law or the resolution of a dispute requires it. When information is no longer needed, we delete it or de-identify it.'
          ]],
          ['How we protect information', [
            'We use administrative, technical and physical safeguards designed to protect personal information, and we limit access to the people and providers who need it to arrange your services. No method of transmission or storage is completely secure, and we cannot guarantee absolute security. Please contact us promptly if you believe your information has been compromised.'
          ]],
          ['Your choices and rights', [
            'You may ask us to:',
            '• Tell you what personal information we hold about you and give you a copy.',
            '• Correct information that is inaccurate or incomplete.',
            '• Delete your information, subject to the records we are required or permitted to keep.',
            '• Stop sending you marketing, or stop contacting you by a particular method.',
            'Depending on where you live, you may have further rights under local law, including the right to appeal a decision we make about your request. We will not treat you differently for exercising any of these rights. To make a request, contact us as described below. We may need to verify your identity before we act on it.'
          ]],
          ['Children', [
            'The website and our memberships are intended for adults. We do not knowingly collect personal information from anyone under 18. If you believe a child has given us personal information, please contact us and we will delete it.'
          ]],
          ['Visitors from outside the United States', [
            'Greencastle is based in the United States, and the information we collect is processed and stored in the United States, where data protection laws may differ from those in your country. By using the website or giving us your information, you understand that it will be transferred to and processed in the United States.'
          ]],
          ['Other websites and providers', [
            'The website may link to other websites, and services are delivered by independent providers. Their privacy practices are their own, and we encourage you to read their policies.'
          ]],
          ['Changes to this policy', [
            'We may update this policy from time to time. The date at the top of this page shows when it was last revised. If we make a material change, we will take reasonable steps to let you know, for example by a notice on this website.'
          ]],
          ['Contact', [
            'For questions about this policy or to make a request about your information, contact Greencastle Life LLC, Miami, Florida, ' + (CONFIG.CONTACT_EMAIL ? 'at ' + CONFIG.CONTACT_EMAIL + '.' : 'through your concierge or through the introduction on this website.')
          ]]
        ]
      },
      terms: {
        title: 'Terms of Use | Greencastle Life', desc: 'The terms that apply to the Greencastle Life website and to services arranged by Greencastle Life LLC.',
        h: ['Terms', 'of *Use*.'],
        intro: ['These terms are an agreement between you and Greencastle Life LLC (“Greencastle”, “we”, “us”). They apply to your use of this website and, together with any membership agreement you enter into with us, to the concierge services we provide.',
                'Please read them carefully. By using the website or submitting an introduction, you agree to these terms and to our Privacy Policy. If you do not agree, please do not use the website.'],
        sections: [
          ['About this website', [
            'This website describes Greencastle and the ZEAL membership and lets you introduce yourself. It does not take bookings or payments. Descriptions of services, membership levels and benefits are general information, may change, and are not an offer that can be accepted through the website.',
            'You must be at least 18 years old to use the website or submit an introduction.'
          ]],
          ['Your introduction', [
            'Submitting an introduction or requesting an invitation does not create a membership and does not oblige either of us to enter into one. Membership is by invitation and at our discretion. You agree that the information you give us is accurate, is your own or is given with the permission of the person it concerns, and that we may contact you about it using the details you provide.'
          ]],
          ['Membership', [
            'If you become a member, the membership level, benefits, dues, term, renewal and cancellation terms will be set out in a separate membership agreement shared with you personally. If that agreement conflicts with these terms, the membership agreement governs.',
            'Phrases such as “member pricing” describe rates we have arranged with partner providers. They are not a guarantee of a particular price, saving or availability.'
          ]],
          ['Our role and partner providers', [
            'Greencastle is a concierge. We arrange services on your behalf with independent partner providers. Unless we tell you otherwise in writing, we do not ourselves provide the beauty, wellness, medical, travel, hospitality or other services we arrange.',
            'Partner providers are independent businesses and are not employees or agents of Greencastle. Each provider is solely responsible for the services it delivers, for holding the licences, qualifications and insurance its work requires, and for its own terms, policies and conduct. Your agreement for a service is with the provider that delivers it.',
            'We choose partners with care, but we do not guarantee the quality, safety, suitability, timing or outcome of any third-party service.'
          ]],
          ['Health, wellness and longevity services', [
            'Nothing on this website is medical advice, and Greencastle does not diagnose, treat or prescribe. Medical, longevity, aesthetic and other licensed services are provided solely by licensed independent providers, who are responsible for your assessment, consent and care. Please speak with a qualified professional before starting any treatment, and do not rely on this website in place of professional advice.'
          ]],
          ['Travel', [
            'Travel is arranged by request with third-party suppliers such as airlines, charter operators, hotels, villas and ground services. Each booking is subject to the supplier’s own terms, including its rules on changes, cancellations, refunds and liability, and to the entry, health and documentation requirements of your destination, which are your responsibility. We recommend suitable travel insurance. Greencastle is not responsible for the acts, omissions, delays or failures of travel suppliers.'
          ]],
          ['Services at your home, hotel or workplace', [
            'When a service is delivered at a place you choose, you are responsible for providing a safe and suitable space, for having permission to receive the service there, and for the conduct of your guests. A provider may decline or end a service if the conditions are unsafe or inappropriate.'
          ]],
          ['Fees, payments and cancellations', [
            'No payment is taken through this website. Membership dues, service fees, deposits, gratuities and any cancellation or late-change charges will be confirmed to you before you commit to them, by your concierge or by the provider, and are payable as stated at that time.'
          ]],
          ['Acceptable use', [
            'You agree not to:',
            '• Use the website for any unlawful purpose or in a way that infringes the rights of others.',
            '• Submit false information or impersonate another person.',
            '• Interfere with the website’s operation or security, introduce malicious code, or attempt to gain access to systems or data you are not authorised to reach.',
            '• Copy, scrape or harvest content or data from the website by automated means without our written permission.'
          ]],
          ['Intellectual property', [
            'The website and its content, including the Greencastle Life and ZEAL names and marks, text, design, imagery, film and software, belong to Greencastle or its licensors and are protected by law. You may view the website for your personal, non-commercial use. You may not reproduce, distribute, modify or create derivative works from it without our written permission.',
            'Imagery on this website is illustrative. It conveys the character of our services and does not depict a specific property, provider or result.'
          ]],
          ['Links to other websites', [
            'The website may link to websites we do not control. We are not responsible for their content or practices, and a link is not an endorsement.'
          ]],
          ['Disclaimers', [
            'The website is provided “as is” and “as available”. To the fullest extent permitted by law, Greencastle disclaims all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose and non-infringement. We do not warrant that the website will be uninterrupted, error-free or secure, or that its content is complete or current.'
          ]],
          ['Limitation of liability', [
            'To the fullest extent permitted by law, Greencastle and its owners, employees and agents will not be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss of profits, data or goodwill, arising from your use of the website or from any service delivered by a third party.',
            'To the fullest extent permitted by law, our total liability for any claim arising from the website or from our concierge services will not exceed the greater of the amount you paid to Greencastle in the twelve months before the claim arose and one hundred US dollars. Nothing in these terms limits liability that cannot lawfully be limited.'
          ]],
          ['Indemnity', [
            'You agree to indemnify and hold harmless Greencastle and its owners, employees and agents from claims, losses and expenses, including reasonable legal fees, arising from your breach of these terms, your misuse of the website or your violation of the rights of another person.'
          ]],
          ['Governing law and disputes', [
            'These terms are governed by the laws of the State of Florida, without regard to its conflict-of-laws rules. Before starting any formal proceeding, each of us agrees to try in good faith to resolve the matter informally by contacting the other. Any proceeding that follows must be brought in the state or federal courts located in Miami-Dade County, Florida, and each of us consents to the jurisdiction of those courts.'
          ]],
          ['Changes to these terms', [
            'We may update these terms from time to time. The date at the top of this page shows when they were last revised. Your continued use of the website after a change means you accept the updated terms.'
          ]],
          ['General', [
            'If any part of these terms is found to be unenforceable, the rest remains in effect. Our failure to enforce a term is not a waiver of it. These terms, the Privacy Policy and any membership agreement are the entire agreement between us about their subject matter. You may not transfer your rights under these terms without our consent.'
          ]],
          ['Contact', [
            'Greencastle Life LLC, Miami, Florida. For questions about these terms, contact us ' + (CONFIG.CONTACT_EMAIL ? 'at ' + CONFIG.CONTACT_EMAIL + '.' : 'through your concierge or through the introduction on this website.')
          ]]
        ]
      }
    },
    affiliate: {
      label: 'Affiliates',
      h: ['Interested in being part', 'of our *journey*?'],
      p: 'We welcome providers, boutique hotels and brands who share our standard of care. Tell us about your work and we will be in touch personally.',
      cta: 'Become an affiliate'
    },
    philosophy: {
      title: 'Life, thoughtfully curated | Greencastle Life',
      desc: 'The Greencastle Life philosophy: beauty, wellbeing and extraordinary journeys, brought into one personal conversation, with intention in every detail.',
      menu: 'Our philosophy',
      hero: { label: ['01', 'The art of living well'], h: ['Life, thoughtfully', '*curated*.'], p: 'Beauty. Wellbeing. Extraordinary journeys. A more considered way to experience it all.' },
      intent: {
        label: ['02', 'The Greencastle philosophy'], foot: 'Intention in every detail',
        h: ['A richer life.', 'A lighter *footprint*.'],
        lead: 'The most meaningful luxury is the freedom to live in a way that feels like you.',
        p: ['Greencastle Life brings beauty, wellness, longevity, travel and thoughtfully curated experiences into one personal conversation. We begin with what matters to you, then help shape the possibilities around it.',
          'Care for people, place and the natural world informs our choices quietly, consistently, and with intention.']
      },
      pillars: ['Personal by nature', 'Thoughtful by design', 'Extraordinary in experience'],
      moment: { foot: 'Less ordinary. More you.', quote: 'Make room for what *moves* you.' },
      standard: {
        label: ['03', 'Our underlying standard'], foot: 'Care, without compromise',
        h: ['Considered luxury.', 'Conscious *choices*.'],
        p: 'Sustainability is part of how we think, choose, and build relationships. We look beyond appearances to the care behind an experience.',
        cta: 'Explore considered living'
      },
      begin: { foot: 'Your next chapter starts with a conversation.', h: ['How would you like', 'to *begin*?'], p: 'Share an idea, a need, or a wish worth pursuing.', cta2: 'Explore membership' }
    },
    travelForm: {
      title: 'Travel Discovery | Greencastle Life',
      desc: 'Tell Greencastle Life about your upcoming journey: where, when, how you like to travel and which details matter most.',
      label: ['01', 'Travel discovery'],
      h: ['Say more now.', 'Say less *later*.'],
      lead: 'Tell us what you\u2019re looking forward to, how you like to travel, and which details matter most. We\u2019ll use your answers to shape a journey around you and the people joining you.',
      modes: ['Travel Discovery', 'VIP Milestone'],
      modeHelp: ['The full form. Share as much as you like in the optional sections.', 'A shorter form for a celebration or milestone journey.'],
      optional: 'Optional',
      send: 'Send to my travel advisor', sending: 'Sending',
      privacy: 'Please keep passport numbers, payment details and account credentials out of this form.',
      consent: 'I agree to be contacted by Greencastle Life about my journey, as described in the ',
      consentLink: 'Privacy Policy',
      errRequired: 'Please add your name and an email or phone number.',
      errConsent: 'Please confirm we may contact you.',
      fail: 'We could not send this just now. Your answers are still here. Please try again in a moment.',
      doneH: ['Thank you for sharing', 'what *matters* to you.'],
      doneP: 'We look forward to planning with you. Your travel advisor will be in touch personally.',
      doneDev: 'Preview only: this form is not yet connected, so nothing was sent.',
      cta: 'Open the Travel Discovery Form',
      ctaH: ['Planning a', '*journey*?'],
      ctaP: 'Say more now, say less later. Share the details once and we will shape the journey around you.',
      contact: { name: 'Full name and preferred name', email: 'Email', phone: 'Phone number', reach: 'Best way to reach you', reachOptions: ['Email', 'Call', 'Text', 'WhatsApp'] },
      long: [
        { title: 'About you', fields: [
          { id: 'who', label: 'Who\u2019s traveling?', help: 'Include the number of adults and children, and children\u2019s ages at the time of travel. Let us know if this is a solo, couples, family, friends, or business trip.' }] },
        { title: 'Your upcoming trip', fields: [
          { id: 'where', label: 'Where would you like to go?', help: 'Share any destinations you\u2019re considering, or tell us if you\u2019d like ideas.' },
          { id: 'when', label: 'When would you like to travel?', help: 'Include preferred dates, how flexible they are, and ideal trip length.' },
          { id: 'from', label: 'Where will everyone depart from?', help: 'Include alternate airports or separate departure cities if relevant.' },
          { id: 'budget', label: 'What budget range feels comfortable?', help: 'Please specify the currency, whether it\u2019s for the group or per person, and what it should cover (flights, stays, transfers, experiences).' },
          { id: 'priorities', label: 'What are your top priorities or non-negotiables?', help: 'Include anything already booked that we should plan around.' }] },
        { title: 'How you like to travel', fields: [
          { id: 'style', label: 'Travel style', help: 'Select any that fit.', options: ['Quiet luxury', 'Design-forward', 'Restorative', 'Adventurous', 'Cultural', 'Romantic', 'Family-centered', 'Social', 'Private'] },
          { id: 'pace', label: 'Pace and structure', help: 'How much would you like planned, and how much time would you like to keep open?' },
          { id: 'experiences', label: 'Experiences you\u2019d like included', options: ['Culinary experiences', 'Arts and culture', 'Beach or boating', 'Nature and adventure', 'Spa and wellness', 'Shopping'], other: 'Other' },
          { id: 'stay', label: 'Preferred stay and room features', help: 'Think boutique hotel, resort, villa, wellness retreat, cruise, or safari lodge. Include room needs such as connecting rooms, a quiet location, an accessible room, or outdoor space.' },
          { id: 'flights', label: 'Flight preferences', help: 'Share your preferred cabin, whether nonstop is a priority, and any favorite airlines.' },
          { id: 'loyalty', label: 'Loyalty points or miles', help: 'If you\u2019d like us to consider them, list the relevant programs and approximate balances.' },
          { id: 'practical', label: 'Practical needs', help: 'Share any dietary, allergy, mobility, accessibility, or other arrangements we should factor into planning. Flag any travel-document questions.' }] },
        { title: 'Celebrations and personal touches', optional: true, fields: [
          { id: 'occasion', label: 'Is there an occasion or milestone behind this trip?', help: 'Include the date if it\u2019s important.' },
          { id: 'feel', label: 'How would you like it to feel?', help: 'Tell us what would make it special, whether it\u2019s dinner with everyone together, a quiet spa morning, or a surprise for someone you love. If it\u2019s a surprise, tell us who should receive planning updates.' }] },
        { title: 'What to bring forward and what to avoid', optional: true, fields: [
          { id: 'favorite', label: 'Tell us about a favorite past trip.', help: 'What made it memorable, and what would you happily do again?' },
          { id: 'differently', label: 'What would you do differently?', help: 'Share any deal-breakers or past frustrations, such as long transfers, crowded properties, or a packed itinerary.' },
          { id: 'wishlist', label: 'What\u2019s on your travel wish list?', help: 'Share up to 10 destinations or experiences, and mark the one you\u2019d most like to plan next.' }] },
        { title: 'Working with your travel advisor', fields: [
          { id: 'involved', label: 'How involved would you like to be?', single: true, options: ['Collaborate throughout', 'Check in on key decisions', 'Review a curated shortlist'] },
          { id: 'spend', label: 'Where would you consider spending more, if anywhere?', help: 'For example, a nonstop flight, a larger suite, or an exceptional private experience.' },
          { id: 'else', label: 'Anything else you\u2019d like us to know?' }] }
      ],
      short: [
        { title: 'Your milestone', fields: [
          { id: 'celebrating', label: 'What are you celebrating, and who\u2019s joining you?', help: 'Include group size and the ages of any children at the time of travel.' },
          { id: 'wherewhen', label: 'Where and when would you like to go?', help: 'Include departure airport, the occasion date if relevant, and any scheduling flexibility.' },
          { id: 'yours', label: 'What would make this journey feel like yours?', help: 'Share a must-have experience, a favorite detail from a past trip, or a long-held travel wish. Flag any surprise that should stay private.' },
          { id: 'mind', label: 'What should we keep in mind?', help: 'Include any deal-breakers, dietary or accessibility needs, and flight cabin or accommodation preferences.' },
          { id: 'budget', label: 'What budget range feels comfortable?', help: 'Specify currency, total or per traveler, and whether it includes flights.' }] }
      ]
    },
    notFound: {
      title: 'Not found | Greencastle Life', desc: 'This page could not be found.',
      h: ['This door leads', 'nowhere *yet*.'], p: 'The page you were looking for is not here. The front door is.',
      home: 'Back to the estate', worlds: 'See the six worlds'
    },
    intake: {
      title: 'Begin | Greencastle Life',
      zealTitle: 'Request an invitation | ZEAL by Greencastle Life',
      zealHello: 'ZEAL \u00b7 A private membership by Greencastle Life',
      desc: 'Introduce yourself to Greencastle Life. A two-minute conversation with your concierge.',
      card: 'Your ZEAL',
      cardEmpty: 'Your answers will gather here.',
      back: 'Back', cont: 'Continue', skip: 'Skip', review: 'Review', send: 'Send to my concierge', sending: 'Sending',
      of: function (a, b) { return a + ' of ' + b; },
      hintEnter: 'Press Enter',
      hintKeys: 'Press 1 to {n} to choose',
      close: 'Close', closeQ: 'Leave your introduction?', closeP: 'Your answers so far will not be kept.', closeStay: 'Keep going', closeLeave: 'Leave',
      q: {
        name: { h: 'First, what should we *call* you?', help: 'First name is perfect.', ph: 'Your first name', err: 'A first name is all we need to begin.' },
        worlds: { hello: 'A pleasure, {name}.', h: 'What would you love *more* of, {name}?', help: 'Choose as many as you like.', err: 'Choose at least one world to continue.' },
        details: { h: 'Tell us a little *more*.', help: 'Optional. It helps your concierge prepare.' },
        where: { h: 'Where should we *come* to you?', help: 'Choose as many as apply.', options: ['Home', 'Hotel', 'Office', 'Yacht', 'A partner location', 'It varies'], area: 'Neighborhood or ZIP (optional)' },
        rhythm: { h: 'How *often* would you like us?', help: 'You can change this at any time.', options: ['Once to start', 'Monthly', 'A few times a month', 'Weekly', 'Ongoing'] },
        who: { h: 'Who is this *for*?', help: 'So we can shape the right membership.', options: ['Just me', 'Me and a partner', 'My family', 'My company or team', 'My hotel or property', 'I represent a partner or provider'] },
        tier: { h: 'Which level feels *right*?', help: 'No commitment. Your concierge will help you choose.', options: ['Founders', 'Circle Society', 'Legacy', 'Help me choose'] },
        when: { h: 'When would you like to *begin*?', help: 'There is no wrong answer.', options: ['This week', 'This month', 'Planning ahead', 'Just exploring'], month: 'Which month?' },
        contact: {
          h: 'How should we *reach* you?', help: 'Your concierge will contact you personally.',
          fullName: 'Full name', email: 'Email', mobile: 'Mobile', method: 'Preferred method', methods: ['Call', 'Text', 'WhatsApp', 'Email'],
          time: 'Best time of day', times: ['Morning', 'Afternoon', 'Evening', 'Any time'],
          consent: 'I agree to be contacted by Greencastle Life about my introduction, as described in the ',
          consentLink: 'Privacy Policy',
          errName: 'Please share your full name.', errEmail: 'That email does not look quite right.', errMobile: 'Add a mobile number so we can reach you that way.',
          errConsent: 'Please confirm we may contact you.'
        },
        note: { h: 'Anything we should *know*?', help: 'Please don’t include medical or health details.', ph: 'An occasion, a preference, a date to work around…', hint: 'Optional. Shift + Enter for a new line.' },
        review: { h: 'Here is how we will *introduce* you.', help: 'Change anything before it goes to your concierge.', edit: 'Edit' }
      },
      labels: { tier: 'Level', worlds: 'Worlds', details: 'In particular', where: 'Where', rhythm: 'Rhythm', who: 'For', when: 'Beginning', contact: 'Reach me', note: 'A note', membership: 'Membership', membershipYes: 'Invitation requested' },
      fail: 'We could not send this just now. Your answers are safe here. Please try again in a moment.',
      retry: 'Try again',
      done: { h: 'Thank you, *{name}*.', p: 'Your concierge will be in touch within one business day.', home: 'Back to the estate', worlds: 'See the six worlds' }
    }
  };

  /* Page metadata for routes that are not in COPY above */
  var ROUTE_PATHS = {
    home: '/', services: '/services', membership: '/membership', 'companies-and-hotels': '/companies-and-hotels',
    about: '/about', begin: '/begin', zeal: '/zeal', 'zeal-invitation': '/zeal/invitation', privacy: '/privacy', terms: '/terms', signature: '/signature', contact: '/contact', philosophy: '/philosophy', 'travel-discovery': '/travel-discovery'
  };
  WORLDS.forEach(function (w) { ROUTE_PATHS[w.route] = w.path; });

  /* The arrival walk is an image sequence (one still per step of the camera), drawn to a canvas.
     Each clip's frames travel together in one file; the last frame of one clip is the first of the next. */
  var SEQ = { dir: 'assets/seq/', dirM: 'assets/seq-m/', last: 144, w: 1600, h: 900, wM: 810, hM: 1440, clips: ['ab', 'bc', 'cd'],
    /* per clip: [source frame number, byte length] in the order the frames sit inside the pack file (a coarse pass first, then the gaps) */
    pack: {"ab":[[0,197326],[32,191116],[64,179778],[96,161470],[128,167552],[16,196282],[48,183642],[80,166142],[112,160144],[144,165936],[8,191118],[24,192702],[40,182332],[56,178648],[72,165208],[88,168020],[104,162094],[120,161272],[136,163046],[4,193920],[12,191230],[20,193984],[28,188504],[36,184578],[44,180848],[52,177178],[60,171710],[68,171100],[76,170680],[84,170702],[92,169662],[100,164646],[108,161772],[116,169694],[124,166272],[132,164912],[140,167014]],"bc":[[2,182792],[20,190546],[38,163308],[56,101138],[74,88438],[92,96892],[110,177368],[128,199130],[11,198546],[29,179592],[47,146086],[65,93572],[83,94494],[101,154078],[119,179132],[137,223044],[7,198156],[16,193942],[25,186488],[34,171978],[43,160844],[52,106690],[61,99640],[70,93728],[79,89926],[88,92110],[97,130126],[106,164776],[115,199034],[124,191706],[133,227478],[142,199760],[4,197648],[9,198552],[14,196638],[18,193844],[22,190014],[27,184156],[32,175498],[36,167762],[40,161256],[45,147770],[50,113088],[54,105232],[58,100630],[63,94034],[68,92100],[72,88222],[76,91508],[81,88926],[86,94154],[90,96266],[94,103404],[99,143092],[104,147234],[108,156376],[112,192768],[117,186612],[122,188222],[126,208906],[130,208338],[135,227596],[140,222060],[144,211106]],"cd":[[3,203070],[27,194730],[51,203124],[75,203646],[99,204150],[123,203350],[15,203558],[39,194100],[63,204546],[87,208124],[111,206250],[135,196910],[9,202100],[21,198380],[33,198646],[45,197320],[57,197572],[69,199054],[81,213610],[93,202178],[105,200770],[117,204812],[129,199170],[141,195686],[6,204190],[12,203546],[18,197954],[24,200958],[30,193984],[36,198358],[42,198050],[48,200164],[54,199526],[60,201126],[66,202096],[72,206794],[78,206530],[84,206638],[90,210804],[96,203640],[102,204856],[108,203278],[114,200686],[120,198658],[126,201710],[132,198940],[138,194348],[144,194954]]}, packM: {"ab":[[0,171774],[25,163496],[50,138708],[75,118392],[100,93048],[125,84370],[13,164838],[38,153792],[63,128320],[88,106526],[113,88062],[138,85766],[6,167274],[19,165440],[31,158334],[44,146218],[56,134682],[69,125038],[81,113222],[94,97946],[106,90144],[119,84294],[131,81530],[144,87108],[3,168910],[9,164558],[16,165306],[22,164478],[28,157074],[34,155824],[41,149178],[47,141852],[53,137830],[59,131460],[66,126848],[72,119120],[78,113282],[85,109264],[91,102284],[97,100192],[103,92880],[110,90784],[116,82650],[122,81856],[128,82278],[135,83246],[141,91716]],"bc":[[3,93798],[23,100342],[44,109622],[64,100970],[85,112800],[105,152354],[126,188144],[13,98194],[33,106446],[54,95998],[75,109972],[95,148666],[116,167260],[136,195484],[8,99532],[18,101320],[28,102300],[39,107290],[49,110448],[59,98154],[69,106534],[80,109844],[90,116394],[100,157198],[111,163928],[121,175104],[131,185586],[141,196660],[5,97802],[10,97920],[15,98824],[21,102246],[26,103328],[31,106724],[36,107360],[41,107630],[46,111662],[51,94316],[57,99132],[62,100046],[67,102206],[72,104678],[77,108008],[82,115798],[87,116060],[93,120980],[98,147976],[103,154730],[108,163490],[113,166692],[118,163478],[123,181092],[129,182828],[134,188644],[139,180644],[144,190458]],"cd":[[4,189022],[32,181298],[60,171758],[88,137546],[116,121008],[144,112290],[18,186690],[46,176960],[74,158912],[102,130740],[130,112422],[11,183708],[25,185994],[39,180200],[53,177478],[67,164636],[81,148044],[95,131440],[109,123568],[123,120142],[137,112494],[7,185824],[14,182546],[21,185388],[28,181636],[35,177738],[42,178464],[49,178226],[56,171930],[63,166034],[70,158320],[77,149146],[84,140638],[91,135072],[98,128878],[105,126476],[112,122934],[119,125534],[126,117078],[133,113706],[140,109830]]} };
  /* copy edited in the site editor (content/*.json, compiled to js/content.js) is laid over the defaults above */
  /* the travel questionnaire's question list lives outside the editor: its shape is too irregular to edit safely there */
  var TRAVEL_Q = { long: COPY.travelForm.long, short: COPY.travelForm.short }; delete COPY.travelForm.long; delete COPY.travelForm.short;
  var CN = window.GCL_CONTENT;
  if (CN) {
    var mergeIn = function (dst, src) {
      Object.keys(src).forEach(function (k) {
        var v = src[k];
        if (v && typeof v === 'object' && !Array.isArray(v) && dst[k] && typeof dst[k] === 'object' && !Array.isArray(dst[k])) mergeIn(dst[k], v);
        else if (v !== null && v !== undefined) dst[k] = v;
      });
    };
    if (CN.copy) mergeIn(COPY, CN.copy);
    if (CN.worlds) CN.worlds.forEach(function (w) { WORLDS.forEach(function (t) { if (t.id === w.id) mergeIn(t, w); }); });
    var S = CN.settings;
    if (S) {
      if (S.phone) { CONFIG.CONTACT_PHONE = S.phone; var dg = String(S.phone).replace(/\D/g, ''); CONFIG.CONTACT_TEL = '+' + (dg.length === 10 ? '1' + dg : dg); }
      if (S.email) CONFIG.CONTACT_EMAIL = S.email;
      if (S.location) CONFIG.CONTACT_PLACE = S.location;
      CONFIG.SOCIAL = { Instagram: S.instagram || '', LinkedIn: S.linkedin || '' };
    }
  }
  window.GCL = { SEQ: SEQ, CONFIG: CONFIG, IMG: IMG, IMG_M: IMG_M, VID: VID, VID_M: VID_M, THUMB: THUMB, WORLDS: WORLDS, SERVICES: SERVICES, COPY: COPY, ROUTE_PATHS: ROUTE_PATHS, TRAVEL_Q: TRAVEL_Q };
})();
