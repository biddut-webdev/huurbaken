type Locale = 'nl' | 'en';
type Step = { title: string; text: string };
type FAQ = { question: string; answer: string };
type LegalSection = { heading: string; text: string };

export const routePaths: Record<Locale, Record<string, string>> = {
  nl: { home: '/nl/', process: '/nl/werkwijze/', about: '/nl/over-ons/', faq: '/nl/faq/', contact: '/nl/contact/', privacy: '/nl/privacy/', legal: '/nl/impressum/' },
  en: { home: '/en/', process: '/en/how-it-works/', about: '/en/about/', faq: '/en/faq/', contact: '/en/contact/', privacy: '/en/privacy/', legal: '/en/legal-notice/' },
};

export const pages: Record<Locale, Record<string, any>> = {
  nl: {
    home: {
      title: 'Huurbaken | Uw verhuurde woning verkopen', description: 'Huurbaken koopt verhuurde woningen rechtstreeks van eigenaren. Verken in alle rust uw mogelijkheden.',
      eyebrow: 'Rechtstreeks kopen van verhuurde woningen', heading: 'Uw woning is verhuurd. Wat is uw volgende stap?',
      intro: 'Overweegt u uw verhuurde woning te verkopen? Huurbaken onderzoekt graag samen met u of een rechtstreekse aankoop past bij uw situatie.',
      primaryCta: 'Bespreek uw woning', secondaryCta: 'Zo werkt het', note: 'Een eerste gesprek is bedoeld om uw situatie te begrijpen.',
      benefitEyebrow: 'Een andere route', benefitHeading: 'Een verkoop die rekening houdt met uw situatie',
      benefits: [
        { title: 'Rechtstreeks contact', text: 'U bespreekt uw woning direct met de partij die een mogelijke aankoop onderzoekt.' },
        { title: 'De verhuurde situatie centraal', text: 'De bestaande verhuurrelatie is onderdeel van het gesprek, niet iets om te verbergen.' },
        { title: 'Ruimte om af te wegen', text: 'U kunt uw mogelijkheden verkennen zonder vooraf ergens aan vast te zitten.' },
      ],
      processEyebrow: 'In heldere stappen', processHeading: 'Eerst begrijpen, dan pas beslissen', processIntro: 'Een zorgvuldig traject begint met een open gesprek en informatie over uw woning.',
      steps: [
        { title: 'Vertel over uw woning', text: 'Deel de locatie en een paar basisgegevens, zodat we uw vraag kunnen begrijpen.' },
        { title: 'Verken de mogelijkheden', text: 'We bespreken de verhuurde situatie en welke informatie nodig is voor een eventuele beoordeling.' },
        { title: 'Weeg uw opties af', text: 'U ontvangt uitleg over mogelijke vervolgstappen en beslist zelf hoe u verder wilt.' },
      ], processLink: 'Bekijk het volledige proces',
      fitEyebrow: 'Voor eigenaren', fitHeading: 'Een woning met huurders vraagt om een eigen gesprek',
      fitText: 'Elke woning en verhuursituatie is anders. Neem contact op om te bespreken of uw situatie binnen de mogelijkheden van Huurbaken valt. Beschikbaarheid en aankoopcriteria moeten nog door het bedrijf worden bevestigd.', fitLink: 'Bekijk veelgestelde vragen',
      faqEyebrow: 'Veelgestelde vragen', faqHeading: 'Eerst duidelijkheid', faqIntro: 'Lees wat u kunt verwachten en welke informatie nog per situatie wordt bekeken.', faqLink: 'Naar alle vragen',
      approach: 'Geen standaardverhaal vooraf: eerst helder krijgen wat voor u en uw woning van belang is.',
    },
    process: {
      title: 'Werkwijze | Huurbaken', description: 'Lees hoe een eerste gesprek over de mogelijke verkoop van uw verhuurde woning verloopt.',
      eyebrow: 'Werkwijze', heading: 'Een rustig en helder proces', intro: 'Een mogelijke verkoop begint met kennismaken en het begrijpen van uw woning en verhuursituatie.',
      steps: [
        { title: 'Uw situatie bespreken', text: 'U vertelt ons over de woning, de locatie en uw vraag. U hoeft nog geen compleet dossier of verkoopbesluit te hebben.' },
        { title: 'Informatie zorgvuldig bekijken', text: 'Als er een mogelijke aansluiting is, bespreken we welke aanvullende informatie nodig is om de woning te beoordelen. De precieze criteria en werkwijze worden nog door Huurbaken bevestigd.' },
        { title: 'Mogelijke vervolgstappen bespreken', text: 'We leggen uit wat een eventueel vervolg inhoudt. U kunt de informatie rustig afwegen; er wordt geen uitkomst of termijn gegarandeerd.' },
      ], caveat: 'De precieze werkwijze, beoordeling en eventuele vervolgstappen zijn afhankelijk van de woning en moeten door Huurbaken worden bevestigd.',
    },
    about: {
      title: 'Over ons | Huurbaken', description: 'Meer over de benadering van Huurbaken bij verhuurde woningen.',
      eyebrow: 'Over Huurbaken', heading: 'Een directe benadering, met aandacht voor de situatie', intro: 'Huurbaken onderzoekt de rechtstreekse aankoop van verhuurde woningen van eigenaren.',
      statementLabel: 'Onze uitgangspunten', statement: 'Eerst luisteren. Dan helder uitleggen wat mogelijk is.',
      paragraphs: [
        'Een verhuurde woning is meer dan een object: er is een eigenaar, een woning en een bestaande verhuursituatie. Daarom begint een gesprek met begrijpen wat er speelt.',
        'Huurbaken wil eigenaren een directe route bieden om een mogelijke verkoop te verkennen. We communiceren zorgvuldig en maken onderscheid tussen bevestigde informatie en zaken die nog moeten worden onderzocht.',
      ], reviewNote: 'Bedrijfsgegevens, teaminformatie, vestigingsplaats en servicegebied ontbreken nog en moeten vóór publicatie door Huurbaken worden aangevuld en gecontroleerd.',
    },
    faq: {
      title: 'Veelgestelde vragen | Huurbaken', description: 'Antwoorden op vragen over de mogelijke verkoop van een verhuurde woning aan Huurbaken.',
      eyebrow: 'Veelgestelde vragen', heading: 'Wat wilt u eerst weten?', intro: 'Algemene uitleg; de mogelijkheden hangen af van uw woning en situatie.',
      faqs: [
        { question: 'Koopt Huurbaken woningen waar huurders wonen?', answer: 'Huurbaken richt zich op verhuurde woningen. Of een specifieke woning in aanmerking komt, moet per situatie worden besproken en bevestigd.' },
        { question: 'Moet ik mijn huurders informeren?', answer: 'Uw verplichtingen kunnen afhangen van uw situatie en de toepasselijke regels. Bespreek dit met een juridisch adviseur; deze website geeft daarover geen juridisch advies.' },
        { question: 'Hoe wordt een woning beoordeeld?', answer: 'Dat hangt onder meer af van de woning en de verhuursituatie. Huurbaken moet de beoordelingsmethode en benodigde informatie nog bevestigen.' },
        { question: 'Hoe lang duurt het proces?', answer: 'Er is geen vaste termijn bevestigd. De doorlooptijd kan afhangen van de woning, beschikbare informatie en eventuele vervolgstappen.' },
        { question: 'Zijn er kosten of verplichtingen aan een eerste gesprek?', answer: 'De voorwaarden van een eerste gesprek en eventuele latere stappen zijn nog niet bevestigd. Vraag hiernaar voordat u verdere stappen zet.' },
        { question: 'Moet ik al een verkoopbesluit hebben genomen?', answer: 'Nee, u kunt contact opnemen om uw situatie te verkennen. Een eerste gesprek is op zichzelf geen verkoopbesluit.' },
      ],
    },
    contact: {
      title: 'Contact | Huurbaken', description: 'Neem contact op om uw verhuurde woning en mogelijke vervolgstappen te bespreken.',
      eyebrow: 'Contact', heading: 'Vertel ons over uw woning', intro: 'Een paar basisgegevens helpen om uw vraag goed te begrijpen. U hoeft nog geen documenten te delen.',
      formHeading: 'Uw eerste bericht', formIntro: 'Vul in wat u al weet. Uw gegevens worden alleen verzonden als de server de aanvraag accepteert.',
      formNotice: 'Als de e-mailbezorging nog niet is ingesteld, krijgt u een melding en wordt geen succes getoond. Uw gegevens worden dan niet verzonden.',
      formPreview: 'Voorbeeldformulier — inzenden is uitgeschakeld.', contactDetailsNote: 'Een telefoonnummer of alternatief contactkanaal is nog niet aangeleverd.',
      fields: { name: 'Naam', email: 'E-mailadres', phone: 'Telefoonnummer', location: 'Locatie van de woning', type: 'Type woning', units: 'Aantal woningen', message: 'Uw vraag of toelichting', optional: '(optioneel)', select: 'Kies een type', types: ['Appartement', 'Woning', 'Meerdere woningen', 'Anders'] },
      privacyText: 'Lees hoe gegevens zouden worden behandeld in de', privacyLink: 'privacyverklaring', submit: 'Verzenden (nog niet beschikbaar)',
    },
    privacy: {
      title: 'Privacyverklaring | Huurbaken', description: 'Privacy-informatie van Huurbaken — concept, nog te controleren.',
      eyebrow: 'Privacy', heading: 'Privacyverklaring', intro: 'Deze conceptpagina is nog niet de definitieve privacyverklaring.',
      reviewWarning: 'CONCEPT — Niet publiceren als definitieve privacyverklaring. Juridische en zakelijke informatie ontbreekt en moet door Huurbaken en een bevoegde adviseur worden ingevuld en gecontroleerd.',
      sections: [
        { heading: 'Verantwoordelijke', text: 'Naam en rechtsvorm van de verantwoordelijke, vestigingsadres en contactgegevens moeten nog worden aangeleverd.' },
        { heading: 'Welke gegevens en waarom', text: 'De definitieve doeleinden, rechtsgrond, categorieën gegevens en eventuele ontvangers moeten worden vastgesteld. Het contactformulier is momenteel niet aangesloten.' },
        { heading: 'Bewaartermijn en rechten', text: 'Bewaartermijnen, procedure voor verzoeken van betrokkenen, bevoegde toezichthouder en contactpunt moeten juridisch worden vastgesteld.' },
        { heading: 'Diensten en doorgifte', text: 'Hosting-, e-mail-, analyse- en eventuele andere dienstverleners, cookies en eventuele internationale doorgiften moeten vóór lancering worden geïnventariseerd.' },
      ],
    },
    legal: {
      title: 'Impressum | Huurbaken', description: 'Juridische kennisgeving van Huurbaken — concept, nog te controleren.',
      eyebrow: 'Juridische informatie', heading: 'Impressum', intro: 'De wettelijk vereiste bedrijfsgegevens zijn nog niet aangeleverd.',
      reviewWarning: 'CONCEPT — Geen compleet of juridisch beoordeeld Impressum. Vul alle toepasselijke gegevens in en laat de pagina vóór publicatie door een juridisch adviseur controleren.',
      sections: [
        { heading: 'Aanbieder', text: '[Naam/rechtsvorm, vertegenwoordiger, volledig vestigingsadres en contactgegevens moeten door Huurbaken worden aangeleverd.]' },
        { heading: 'Register en identificatie', text: '[Toepasselijke registratiegegevens, registratienummer en btw-identificatienummer moeten worden bevestigd of als niet van toepassing worden beoordeeld.]' },
        { heading: 'Inhoudelijk verantwoordelijk', text: '[Naam en volledig adres van de inhoudelijk verantwoordelijke indien dit wettelijk vereist is.]' },
        { heading: 'Geschillenbeslechting', text: '[Vereiste informatie over consumenten- of geschillenbeslechting moet juridisch worden vastgesteld.]' },
      ],
    },
  },
  en: {
    home: {
      title: 'Huurbaken | Sell your rented property', description: 'Huurbaken buys rented properties directly from owners. Explore your options in a considered conversation.',
      eyebrow: 'Direct purchase of rented property', heading: 'Your property is rented. What comes next?',
      intro: 'Considering selling your rented property? Huurbaken would be glad to explore with you whether a direct purchase could suit your situation.',
      primaryCta: 'Discuss your property', secondaryCta: 'How it works', note: 'An initial conversation is about understanding your situation.',
      benefitEyebrow: 'A different route', benefitHeading: 'A sale conversation that starts with your circumstances',
      benefits: [
        { title: 'Direct conversation', text: 'Discuss your property directly with the party considering a potential purchase.' },
        { title: 'Tenancy in context', text: 'The existing rental arrangement is part of the conversation, not something to overlook.' },
        { title: 'Room to consider', text: 'Explore your options without making a commitment in advance.' },
      ],
      processEyebrow: 'Clear steps', processHeading: 'Understand first, decide later', processIntro: 'A considered process begins with an open conversation and information about your property.',
      steps: [
        { title: 'Tell us about the property', text: 'Share the location and a few basic details so we can understand your enquiry.' },
        { title: 'Explore the possibilities', text: 'Discuss the tenancy and what information might be needed for an initial assessment.' },
        { title: 'Consider your options', text: 'Hear about possible next steps and decide for yourself how you would like to proceed.' },
      ], processLink: 'See the full process',
      fitEyebrow: 'For property owners', fitHeading: 'A rented property deserves a considered conversation',
      fitText: 'Every property and tenancy is different. Get in touch to discuss whether your situation may fit Huurbaken’s scope. Availability and purchase criteria still need to be confirmed by the business.', fitLink: 'Read frequently asked questions',
      faqEyebrow: 'Frequently asked questions', faqHeading: 'Start with clarity', faqIntro: 'Learn what to expect and what will depend on your individual circumstances.', faqLink: 'See all questions',
      approach: 'No assumptions up front: first understand what matters to you and your property.',
    },
    process: {
      title: 'How it works | Huurbaken', description: 'Learn how an initial conversation about selling your rented property may work.',
      eyebrow: 'How it works', heading: 'A considered, clear process', intro: 'A potential sale starts by getting to know you and understanding your property and tenancy.',
      steps: [
        { title: 'Discuss your situation', text: 'Tell us about the property, its location and your question. You do not need a complete file or a decision to sell.' },
        { title: 'Review the information', text: 'If there may be a fit, we can discuss what additional information is needed to assess the property. Huurbaken still needs to confirm its exact criteria and approach.' },
        { title: 'Discuss possible next steps', text: 'We explain what a potential next stage could involve. You can consider the information at your own pace; no outcome or timeframe is guaranteed.' },
      ], caveat: 'The precise process, assessment and possible next steps depend on the property and must be confirmed by Huurbaken.',
    },
    about: {
      title: 'About | Huurbaken', description: 'Learn about Huurbaken’s considered approach to rented property.',
      eyebrow: 'About Huurbaken', heading: 'A direct approach, with care for the circumstances', intro: 'Huurbaken explores the direct purchase of rented properties from their owners.',
      statementLabel: 'Our principles', statement: 'Listen first. Then explain clearly what may be possible.',
      paragraphs: [
        'A rented property is more than an asset: there is an owner, a home and an existing tenancy. That is why a conversation should begin by understanding the circumstances.',
        'Huurbaken aims to offer owners a direct way to explore a potential sale. We communicate carefully and distinguish confirmed information from matters that still need to be assessed.',
      ], reviewNote: 'Company details, team information, registered location and service area have not yet been provided and must be completed and verified by Huurbaken before publication.',
    },
    faq: {
      title: 'FAQ | Huurbaken', description: 'Answers to common questions about a potential sale of a rented property to Huurbaken.',
      eyebrow: 'Frequently asked questions', heading: 'What would you like to know first?', intro: 'General information only; options depend on your property and circumstances.',
      faqs: [
        { question: 'Does Huurbaken buy properties with tenants in place?', answer: 'Huurbaken focuses on rented properties. Whether a specific property may be considered needs to be discussed and confirmed individually.' },
        { question: 'Do I need to tell my tenants?', answer: 'Your obligations may depend on your circumstances and applicable rules. Seek advice from a legal professional; this website does not provide legal advice.' },
        { question: 'How is a property assessed?', answer: 'This depends on factors including the property and tenancy. Huurbaken still needs to confirm its assessment method and required information.' },
        { question: 'How long does the process take?', answer: 'No standard timeframe has been confirmed. Timing may depend on the property, available information and any next steps.' },
        { question: 'Are there costs or obligations for an initial conversation?', answer: 'The terms of an initial conversation and any later steps have not yet been confirmed. Please ask before proceeding.' },
        { question: 'Do I need to have decided to sell?', answer: 'No. You can get in touch to explore your situation. An initial conversation is not itself a decision to sell.' },
      ],
    },
    contact: {
      title: 'Contact | Huurbaken', description: 'Get in touch to discuss your rented property and possible next steps.',
      eyebrow: 'Contact', heading: 'Tell us about your property', intro: 'A few basic details can help us understand your enquiry. You do not need to share documents at this stage.',
      formHeading: 'Your first message', formIntro: 'Share what you know so far. Your details are sent only if the server accepts the inquiry.',
      formNotice: 'If email delivery has not been configured, you will see an error and no success message. Your details will not be sent.',
      formPreview: 'Form preview — submission is disabled.', contactDetailsNote: 'A phone number or alternative contact channel has not yet been provided.',
      fields: { name: 'Name', email: 'Email address', phone: 'Phone number', location: 'Property location', type: 'Property type', units: 'Number of units', message: 'Your question or context', optional: '(optional)', select: 'Choose a type', types: ['Apartment', 'House', 'Multiple properties', 'Other'] },
      privacyText: 'Please read how information would be handled in the', privacyLink: 'privacy policy', submit: 'Send (not available yet)',
    },
    privacy: {
      title: 'Privacy policy | Huurbaken', description: 'Huurbaken privacy information — draft for review.',
      eyebrow: 'Privacy', heading: 'Privacy policy', intro: 'This draft page is not the final privacy policy.',
      reviewWarning: 'DRAFT — Do not publish as a final privacy policy. Legal and business information is missing and must be completed and reviewed by Huurbaken and an appropriate adviser.',
      sections: [
        { heading: 'Data controller', text: 'The controller’s legal name and form, registered address and contact details still need to be supplied.' },
        { heading: 'Information and purposes', text: 'Final purposes, legal bases, categories of data and any recipients must be established. The contact form is not currently connected.' },
        { heading: 'Retention and rights', text: 'Retention periods, process for data-subject requests, competent supervisory authority and contact point must be established with legal advice.' },
        { heading: 'Services and transfers', text: 'Hosting, email, analytics and other service providers, cookies and any international transfers must be inventoried before launch.' },
      ],
    },
    legal: {
      title: 'Legal notice | Huurbaken', description: 'Huurbaken legal notice — draft for review.',
      eyebrow: 'Legal information', heading: 'Legal notice', intro: 'The required business details have not yet been provided.',
      reviewWarning: 'DRAFT — This is not a complete or legally reviewed legal notice. Add all applicable details and have this page reviewed by a legal adviser before publication.',
      sections: [
        { heading: 'Service provider', text: '[Huurbaken must provide its legal name and form, representative, full registered address and contact details.]' },
        { heading: 'Registration and identification', text: '[Applicable register details, registration number and VAT identification number must be confirmed or assessed as not applicable.]' },
        { heading: 'Responsible for content', text: '[Name and full address of the person responsible for editorial content, if legally required.]' },
        { heading: 'Dispute resolution', text: '[Any required consumer or dispute-resolution information must be determined with legal advice.]' },
      ],
    },
  },
};
