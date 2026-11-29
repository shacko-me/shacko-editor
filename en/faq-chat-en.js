// faq-chat-en.js - SHACKO FAQ Chatbot (English, no API)
// Version 2026-11-29.4
(function () {
  console.info("faq-chat-en.js 2026-11-29.4");
  const SECTION_CONFIG = {
    groups: {
      photography: { label: "photography",         patterns: ["photography","photos","photo","images","image"] },
      audio:       { label: "audio",               patterns: ["audio"] },
      video:       { label: "video",               patterns: ["video","videos"] },
      document:    { label: "documents",           patterns: ["document","documents"] },
      sticker:     { label: "stickers and vectors", patterns: ["sticker","stickers","vector","vectors"] },
      card:        { label: "business cards",      patterns: ["card","cards"] },
      menu:        { label: "food menus",          patterns: ["menu","menus"] },
      computer:    { label: "computers",
        patterns: ["computer","computers","pc","pcs","laptop","laptops","desktop","windows","format","formatting","teamviewer","remote support","bloatware","diagnostic","new computer setup","new equipment"] },
      pod:         { label: "print on demand (POD)", patterns: ["pod","print on demand"] },
      wallpaper:   { label: "mobile wallpapers",   patterns: ["wallpaper","wallpapers","phone wallpaper","mobile wallpaper","phone model","mobile model","tablet wallpaper","pc wallpaper"] },
      pricing:     { label: "pricing and payments", patterns: ["price","prices","pricing","cost","costs","rate","rates","payment","payments","quote"] },
      faq:         { label: "frequently asked questions", patterns: ["faq"] }
    },
    pages: {
      photo_restoration: { label: "Photo Restoration", group: "photography",
        url: "https://shacko-me.github.io/shacko-editor/en/photo-restoration/",
        patterns: ["photo restoration","restore photo","restore image","repair photo","repair image","fix photo","old photo","old image","damaged photo","damaged image","recover photo","restoration"] },
      photo_editing: { label: "Photo Editing", group: "photography",
        url: "https://shacko-me.github.io/shacko-editor/en/photo-editing/",
        patterns: ["photo editing","edit photo","edit image","image editing","retouch","retouching","id photo","id photos","id picture","id pictures","passport photo","passport photos","headshot","headshots","profile photo","profile picture","change photo background","remove photo background","change the background of a photo","remove the background of a photo","remove background","photo background","photo color correction","improve photo","improve a photo","retouch a photo"] },
      audio_editing: { label: "Audio Editing", group: "audio",
        url: "https://shacko-me.github.io/shacko-editor/en/audio-editing/",
        patterns: ["edit audio","audio editing","edit podcast","separate vocals","separate instrumental","remove noise","noise removal","change audio format","optimize audio"] },
      video_editing: { label: "Edited Videos", group: "video",
        url: "https://shacko-me.github.io/shacko-editor/en/edited-videos/",
        patterns: ["edit video","edit videos","video editing","edited video","video for social media","video for tiktok","video for instagram","video for reels","video compilation","compile videos","overlay","twitch","obs","audio video sync","slideshow","travel video","slow motion"] },
      document_editing: { label: "Document Editing", group: "document",
        url: "https://shacko-me.github.io/shacko-editor/en/document-editing/",
        patterns: ["edit document","document editing","pdf document","word document","correct text","text correction","diploma","report","translate document","scanned document"] },
      logos_stickers: { label: "Logos & Stickers", group: "sticker",
        url: "https://shacko-me.github.io/shacko-editor/en/logos-stickers/",
        patterns: ["logo","logos","vector","vectors","vectorize","vectorization","vectorize image","convert to vector","image to vector"] },
      whatsapp_stickers: { label: "WhatsApp Stickers", group: "sticker",
        url: "https://shacko-me.github.io/shacko-editor/en/whatsapp-stickers/",
        patterns: ["whatsapp stickers","whatsapp sticker","sticker pack","stickers for whatsapp"] },
      business_cards: { label: "Business Cards", group: "card",
        url: "https://shacko-me.github.io/shacko-editor/en/business-cards/",
        patterns: ["business card","business cards","digital card","digital cards","update card","card format"] },
      food_menus: { label: "Food Menus", group: "menu",
        url: "https://shacko-me.github.io/shacko-editor/en/food-menus/",
        patterns: ["food menu","food menus","restaurant menu","menu design","menu style","menu theme","menu template"] },
      computer_services: { label: "Computer Services", group: "computer",
        url: "https://shacko-me.github.io/shacko-editor/en/computer-services/",
        patterns: ["computer service","computer services","pc service","pc services","repair computer","repair pc","repair laptop","fix pc","fix computer","fix laptop","pc repair","computer repair","laptop repair","pc maintenance","computer maintenance","pc optimization","optimize pc","optimize computer","technical support pc","tech support","program installation","install program","install programs","install software","software installation","install applications","format pc","format computer","pc format","reinstall windows","install windows","windows installation","slow pc","slow computer","slow laptop","virus","antivirus","remove virus","malware","spyware","pc setup","pc configuration","setup pc","drivers","update drivers","remote support","bloatware","new computer setup","new equipment"] },
      pod: { label: "Print on Demand (POD)", group: "pod",
        url: "https://shacko-me.github.io/shacko-editor/en/print-on-demand-pod/",
        patterns: ["print on demand","print-ready files","designs for pod","design for pod","files for pod"] },
      mobile_wallpapers: { label: "Mobile Wallpapers", group: "wallpaper",
        url: "https://shacko-me.github.io/shacko-editor/en/mobile-wallpapers/",
        patterns: ["mobile wallpaper","mobile wallpapers","phone wallpaper","phone wallpapers","phone model","mobile model","tablet wallpaper","pc wallpaper"] },
      pricing: { label: "Pricing & Payments", group: "pricing",
        url: "https://shacko-me.github.io/shacko-editor/en/pricing-payments/",
        patterns: ["price list","price table","pricing section","payment methods"] },
      faq: { label: "FAQ", group: "faq",
        url: "https://shacko-me.github.io/shacko-editor/en/faq/",
        patterns: ["frequently asked questions","faq section"] }
    }
  };

  const NAV_VERBS = ["take me","go to","show me","open","section","page","where is","where can i find","where do i find","access","link","navigate","bring me","jump to"];

  const CATS = [
    { id: "general", label: "General", icon: "ℹ️", questions: [
      { q: "How does it work?", a: "The services are completely digital, so I don't have a physical location. To start any project, I require a 50% deposit of the total cost of the service. Once the work is finished, I send a watermarked, lower-resolution sample so you can check the result before completing the payment.\n\nWhen I receive the remaining 50%, I deliver the final material without a watermark and in the agreed resolution or format.\n\nThe payment methods available may vary depending on the client's country. For international payments I offer options such as USDC, ACH transfers, and PayPal, among others available depending on the case.\n\nNo physical shipments of any kind are made; everything is digital.", k: ["how it works", "how do you work", "physical shipping", "watermark"] },
      { q: "How do payments work?", a: "I accept different payment methods, both local and international. The available options are:\n\n• USDC (Polygon): one of my preferred options for international payments, due to its low transfer costs and fast processing. I coordinate the address and network beforehand.\n\n• ACH (United States): available for clients who prefer bank transfers from the United States.\n\n• Local bank transfer: available through Banco General, for payments made from Panama.\n\n• PayPal: an alternative for international clients who prefer this platform. The corresponding fees must be considered.\n\nI agree on the payment method with the client beforehand, depending on their country and available options.\n\nImportant: the agreed service amount must be received in full. Any fee, transfer charge, conversion, or network cost generated by the selected method must be covered by the client.", k: ["payment", "payments", "pay", "payment methods", "paypal", "usdc", "ach", "banco general", "bank transfer", "polygon"], link: "pricing" },
      { q: "Can I pay from another country?", a: "Yes, I accept international payments. I currently offer options such as USDC, ACH transfers, and PayPal. The most convenient method will depend on your country, the available payment options, and the costs of each transaction.", k: ["another country", "from abroad", "international payment", "international payments"] },
      { q: "Who covers the payment fees?", a: "The client must cover the fees and additional charges generated by the selected payment method, including transfers, receiving fees, currency conversion, or network costs. The amount I receive for the service will always be the one agreed beforehand, with no deductions.", k: ["fee", "fees", "who pays the fees"] },
      { q: "What if I don't have any of the payment methods?", a: "No problem. I can review the alternatives available to both of us and agree on the most convenient payment method before starting the project.", k: ["do not have paypal", "none of the methods", "other payment method"] },
      { q: "Why is a 50% deposit required?", a: "To start any project, I require a 50% advance payment of the total service cost. It reserves my time and lets me start working in an organized and responsible way. The remaining 50% must be paid once the work is finished and before the final files or products are delivered.\n\nAny additional expenses from the selected payment method must be covered by the client, so that I receive the agreed amount without deductions.\n\nThis policy aims to avoid last-minute cancellations, ensure commitment from both sides, and keep the work process transparent.", k: ["deposit", "advance payment", "upfront", "50%"] },
      { q: "What is the delivery time?", a: "It may vary depending on my workload at the moment. I make sure to tell you my availability beforehand; delivery can take 1 to 5 days.", k: ["delivery time", "how long does delivery take"] },
      { q: "How much does it cost?", a: "Jobs have different costs, since each one usually involves different procedures. Visit the pricing section for more detailed information.", k: ["cost", "price", "prices", "how much", "rates"], link: "pricing" },
      { q: "How are the files sent?", a: "By email (high quality), WhatsApp (standard quality), or cloud hosting for heavy files.\n\nPlease be specific about your request and provide the necessary information from the start; any requested change not established beforehand has an additional cost.", k: ["file delivery", "receive the files", "receive my files"] },
      { q: "Project location and language", a: "Both national and international, in Spanish or English.", k: ["location", "language", "spanish", "where are you", "international"] },
      { q: "How do I contact you, and what are your hours?", a: "For questions, service requests, or quotes, you can contact me by email.\n\nYou can also use WhatsApp if this option is enabled in my contact channels.\n\nSupport hours and availability for new projects are coordinated in advance.", k: ["contact", "hours", "schedule", "whatsapp", "email"], link: "faq" },
      { q: "Additional information", a: "Some sections of this website have additional information that is important to read before requesting a service. I recommend reviewing each page, including descriptions, notes, and photo captions, to learn the corresponding conditions.\n\nIt is important to provide all the necessary project information from the start. Any change, element, or additional request not agreed initially may have an extra cost.\n\nIf I detect any error attributable to my work during delivery, I will correct it at no additional cost.\n\nI will deliver the final files once the full payment for the service is completed.", k: ["additional information", "error", "errors", "mistake", "conditions"], link: "faq" },
      { q: "Who are you / About me?", a: "My name is Juan Pablo (JP). Since I was 15, I started using multimedia editing tools, both for video and image. I use (Shacko) as a pseudonym to offer my editing services. My work covers multimedia editing and the IT sector (Windows). 🇵🇦 1995 🇵🇦", k: ["about me", "who are you"] },
    ] },
    { id: "photos", label: "Photo Restoration & Editing", icon: "🖼️", questions: [
      { q: "Can any photo be restored?", a: "No. Some photos are too damaged to be restored. Their condition must be analyzed to determine whether they are suitable for restoration.", link: "photo_restoration" },
      { q: "What is the price of photo restoration?", a: "Each restoration has a different cost, depending on the damage and the edits needed. The photo is always evaluated first to determine the price.", link: "pricing" },
      { q: "How should I send the photo to be restored?", a: "Photos should be scanned with a physical scanner. Apps such as CamScanner or pictures taken with a cell phone do not guarantee adequate work, since the photo loses a lot of detail in quality and sharpness." },
      { q: "What types of photo editing do you offer?", a: "I offer everything from basic color and brightness adjustments, removal of unwanted elements, and red-eye correction, to detailed retouching such as skin improvements and background changes, ID photos, festive events, etc.", link: "photo_editing" },
      { q: "Can you remove objects or people from a photo?", a: "Yes, I can remove unwanted elements from a photo, as long as the affected area allows a realistic edit; otherwise, it is better not to do it." },
      { q: "What photo file formats do you accept?", a: "I accept a wide variety of formats, including JPEG, PNG, TIFF, and RAW, but I prefer to work with high-quality files for better results." },
      { q: "In what format do you deliver edited photos?", a: "I deliver photos in the format the client prefers, such as JPEG for general use, or TIFF/PNG for higher lossless quality. I can also adjust the resolution to your needs." },
      { q: "How much does photo editing cost?", a: "The price varies depending on the complexity of the edit.", link: "pricing" },
      { q: "Can you edit a photo for an ID / passport?", a: "Yes, we do ID-style or passport photo editing: background adjustment, lighting correction, cropping to the required format, etc. Visit the Photo Editing section to see samples or write to me with the specific requirements.", link: "photo_editing", k: ["id photo", "passport photo"] },
      { q: "Can you remove or change the background of a photo?", a: "Yes, we can remove or replace the background of a photograph as needed (white background for ID, transparent background, scene change, etc.). Tell me the background style or color you want and I'll prepare the edit.", link: "photo_editing", k: ["change background", "remove background"] },
      { q: "Do you make mobile wallpapers?", a: "Yes, I can create custom mobile wallpapers. Tell me the style, colors, or theme you want and I'll prepare options adapted to your device's resolution.", link: "mobile_wallpapers", k: ["wallpaper", "wallpapers"] },
    ] },
    { id: "video", label: "Video Editing", icon: "🎬", questions: [
      { q: "What types of videos do you edit?", a: "I edit a wide range of videos, from promotional and corporate content to videos for social media, weddings, special events, cooking, school, college, and university assignments, podcasts, desktop screen recordings, and much more.", link: "video_editing" },
      { q: "How should I send my video files?", a: "You can send your files through Google Drive, WeTransfer, or any other cloud storage service. If there are several recordings that must go in sequence, the file names should be in order; for example: video_01.mp4, video_02.mp4, video_03.mp4." },
      { q: "Can I send videos recorded on my phone or camera?", a: "Yes, I accept videos recorded on any device. Just make sure the quality is as good as possible, and check that the recordings are in the proper format (horizontal or vertical) to avoid a wrong final format." },
      { q: "What video file formats do you accept?", a: "I work with the most common video formats, such as MP4, MOV, AVI, and WMV. If you have a different format, contact me to check its compatibility." },
      { q: "How long does video editing take?", a: "Delivery time depends on the complexity of the project and the length of the video. Generally, simpler projects can be ready in 1 to 5 business days. For more elaborate projects, I give an estimate after reviewing the details." },
      { q: "Can I request revisions after the video is edited?", a: "Yes, I offer a limited number of free revisions depending on the job you request. Additional revisions may have an extra cost." },
      { q: "What elements can be included in video editing?", a: "I can add music, subtitles, transitions, audio improvements, special effects, animated graphics, color correction, and more. Tell me what you need and I will include it in the edit." },
      { q: "Can I choose the music for my video?", a: "Of course, you can provide the music or choose a track from my royalty-free music library. I can also look for suitable music for your project." },
      { q: "How confidential are my videos?", a: "I guarantee total confidentiality and security for your content. Your videos will not be shared with third parties and will be stored securely during the editing process." },
      { q: "Can you compile multiple videos into one?", a: "Yes, we create video compilations for social media, presentations, or personal projects. We can also sync audio and image, and apply color correction.", link: "video_editing", k: ["compile", "compilation"] },
      { q: "Do you make Twitch (OBS) overlays?", a: "Yes, we design overlays for live streams (Twitch, OBS). Tell me the style you want and I'll prepare a proposal tailored to your channel.", link: "video_editing", k: ["overlay", "overlays", "twitch", "obs"] },
    ] },
    { id: "audio", label: "Audio", icon: "🎵", questions: [
      { q: "What audio editing services do you offer?", a: "We offer background noise removal, vocal/instrumental separation, volume adjustment, synchronization, audio trimming, transition effects, format conversion (WAV, FLAC, MP3, OGG, Opus, WMA), and social media optimization. Headphones are recommended for reviewing the result.", link: "audio_editing" },
      { q: "Can you separate vocals from music?", a: "Yes, we perform track separation (vocal and instrumental) for school, university, or personal projects. We can also clean the audio and balance levels.", link: "audio_editing" },
      { q: "What audio formats do you work with?", a: "We work with WAV, FLAC, MP3, OGG, Opus, and WMA. If you have another format, contact me to verify compatibility.", link: "audio_editing", k: ["audio formats"] },
      { q: "Can you optimize audio for social media?", a: "Yes, I adjust audio so it sounds clear and well-leveled on platforms like YouTube, TikTok, Instagram, and podcasts.", link: "audio_editing" },
    ] },
    { id: "stickers", label: "Stickers / Vectors", icon: "✨", questions: [
      { q: "What kind of stickers or vectors can I request?", a: "I offer custom stickers and vectors for any purpose, from simple designs to detailed graphics. You can request icons, logos, characters, and illustrations for print or digital use." },
      { q: "In what format do you deliver stickers and vectors?", a: "I deliver stickers and vectors in formats such as SVG, EPS, PNG, and PDF, so they can be used both for print and web." },
      { q: "Can you convert an existing sticker into a vector?", a: "Yes, I can convert your stickers or low-resolution images into scalable vectors, preserving the quality and details of the original design.", k: ["vectorize", "convert image to vector"], link: "logos_stickers" },
      { q: "Can I request changes after receiving the design?", a: "I offer a limited number of free revisions. If you need additional changes, I can make them for an extra fee." },
      { q: "What is the delivery time for stickers or vectors?", a: "Delivery time varies depending on the complexity of the design, but on average it takes 1 to 7 business days." },
      { q: "Do you make logos?", a: "No, I don't make logos or create personal brands. Vectorizations are usually of elements that have already been created.", k: ["logo", "logos"] },
      { q: "Do you make WhatsApp stickers?", a: "Yes, I can create custom WhatsApp sticker packs. They're delivered ready to use (proper format and transparent background when needed).", link: "whatsapp_stickers", k: ["whatsapp stickers", "whatsapp sticker"] },
      { q: "Do you offer print on demand (POD)?", a: "I don't do print on demand (POD) directly. What I offer is the design and preparation of files (stickers, illustrations, graphics, etc.) optimized and ready for you to use in a print-on-demand service. Tell me about your project details.", link: "pod", k: ["pod", "print on demand"] },
      { q: "Do you make mobile wallpapers?", a: "Yes, I can create custom mobile wallpapers. Tell me the style, colors, or theme you want and I'll prepare options adapted to your device's resolution.", link: "mobile_wallpapers" },
    ] },
    { id: "menus", label: "Food Menus", icon: "🍽️", questions: [
      { q: "What information do I need to provide for a food menu?", a: "To create a menu, I need the restaurant name; if you have a logo, you can provide it in good quality; and the complete list of dishes with descriptions and prices. You can provide a draft in a notebook or digital document.", link: "food_menus" },
      { q: "Can I include pictures of the dishes in the menu?", a: "Yes, you can include pictures of your dishes. Make sure to provide them in high quality so they look professional and attractive in the final design." },
      { q: "What menu formats can I request?", a: "I offer menus in digital format (PDF, JPG, PNG) to share online or to print. I can also design menus adapted to social media or mobile apps." },
      { q: "Is it possible to update an existing menu?", a: "Yes, I can update existing menu designs, whether to change prices, add new dishes, or make any other change you need." },
      { q: "What design styles or themes do you offer for menus?", a: "I can start from a base or a sample image you have, or offer some templates so you can choose the one you like." },
      { q: "How long does menu design take?", a: "Delivery time depends on the complexity and level of detail of the design. Usually, a simple menu takes 3 to 5 business days. More complex designs may take longer." },
      { q: "Can I request a printed and a digital menu at the same time?", a: "Yes, I can create both so you have options to print and to share digitally." },
      { q: "What if I don't have a clear idea for the menu design?", a: "No worries, I can advise you and present proposals based on your restaurant's style and your needs. I have templates and examples that can inspire you." },
    ] },
    { id: "cards", label: "Business Cards", icon: "💼", questions: [
      { q: "What basic information should my business card include?", a: "I recommend including your name, title or position, company name, logo, phone number, email, and website. You can also include social media or a physical address if relevant to your business.", link: "business_cards" },
      { q: "I don't have a logo for my business, can you create one?", a: "No, I don't make logos or create personal brands. Logos are usually elements that have already been created." },
      { q: "Can I request a custom design for my business card?", a: "Yes, I offer custom designs adapted to your visual identity. You can also choose a pre-made template if you prefer a quick and affordable option." },
      { q: "Do you make digital business cards?", a: "The business cards are digital: you can take the design to a print shop, and also use it digitally." },
      { q: "In what format will I receive my digital card?", a: "Digital cards are delivered in formats such as PNG, JPG, or PDF, according to your preference. These formats are ideal for sharing on digital platforms or printing." },
      { q: "Do you update digital business cards?", a: "Yes, if you need to update the information on your card, I can make the changes. Just contact me with the details to modify." },
      { q: "What advantages do digital cards have over physical ones?", a: "Digital cards are easier to share, eco-friendly, can be updated without reprinting, and offer more interactivity, such as links and QR codes. They can be shared by email, WhatsApp, social media, etc." },
    ] },
    { id: "documents", label: "Document Editing", icon: "📄", questions: [
      { q: "Do edited or restored documents have legal validity?", a: "No document has legal validity. These documents are intended for personal keeping or for school, college, or university assignments." },
      { q: "What kind of documents can I send for editing?", a: "You can send documents in formats such as PDF, Word, and images that need editing (for example, JPG or PNG), to be modified or improved.", link: "document_editing" },
      { q: "What document editing services do you offer?", a: "I offer services such as text correction, format changes, restoration of damaged documents, and visual changes to documents (titles, logos, stamps) in tools such as Photoshop, Word, or PDF." },
      { q: "Can you edit images or graphics inside my documents?", a: "Yes, I can modify, add, or remove images, graphics, and any other visual element in documents such as PDF or Word files." },
      { q: "Is it possible to change the language of a document?", a: "Yes, I can translate documents while keeping the original design, without altering the content, only adapting it to the requested language.", k: ["translate document", "translation"] },
      { q: "How long does it take to edit a document?", a: "The time depends on the type of editing your document needs. Small corrections can be done in a few hours, while more detailed work may take days." },
      { q: "How are edited documents delivered?", a: "Edited documents are delivered in the format in which they were provided: Word, PDF, or image." },
      { q: "Can you edit documents with sensitive or legal content?", a: "Yes, I edit important documents such as diplomas or official documents, always keeping them confidential and without altering the document's legality, but remember it has no legal validity for any kind of procedure." },
      { q: "Do you offer spelling and grammar correction?", a: "Yes, I offer text review to correct spelling and grammar errors in documents." },
      { q: "Can I request changes after receiving the edited document?", a: "Yes, you can request revisions or additional changes, and I will gladly make the necessary adjustments following your instructions, but there will be an additional price, since it was not established beforehand." },
    ] },
    { id: "others", label: "Others / Computers", icon: "💻", questions: [
      { q: "Do you offer computer services (PC / Windows)?", a: "Yes, I offer computer services oriented to PC (Windows). You can tell me exactly what you need (optimization, maintenance, configuration, troubleshooting, etc.) to see how I can help you.", link: "computer_services" },
      { q: "How much does it cost to format a PC?", a: "Formatting costs 35 USD. We also offer combos: formatting + basic programs (40 USD) and formatting + Windows setup + programs (50 USD).", link: "computer_services", k: ["format a pc", "format my pc", "pc formatting", "formatting cost"] },
      { q: "How much does software installation cost?", a: "Software installation costs 10 USD. I can install office suites, browsers, antivirus, drivers, and more.", link: "computer_services", k: ["software installation", "install software", "install programs"] },
      { q: "Do you offer remote support?", a: "Yes, I provide remote technical support via TeamViewer to solve issues without travel. Ideal for diagnostics, configurations, and optimization.", link: "computer_services", k: ["remote support", "teamviewer"] },
      { q: "Do you remove bloatware?", a: "Yes, I remove bloatware and unnecessary programs to improve system performance and cleanliness.", link: "computer_services" },
      { q: "Do you set up new computers?", a: "Yes, I set up new computers: operating system, drivers, essential programs, and basic customization so it's ready to use.", link: "computer_services" },
      { q: "Does formatting require dropping off the equipment?", a: "Formatting and services requiring physical delivery are for nearby people (acquaintances or friends of acquaintances) due to location. Remote services can be from anywhere.", link: "computer_services" },
      { q: "Do you fix slow or virus-infected PCs?", a: "Yes, I diagnose and fix performance and security issues on PC (Windows): virus/malware removal, cleaning unnecessary files, system optimization, etc.", link: "computer_services" },
      { q: "Do you make WhatsApp stickers?", a: "Yes, I can create custom WhatsApp sticker packs. They're delivered ready to use (proper format and transparent background when needed).", link: "whatsapp_stickers" },
      { q: "Do you offer print on demand (POD)?", a: "I don't do print on demand (POD) directly. What I offer is the design and preparation of files (stickers, illustrations, graphics, etc.) optimized and ready for you to use in a print-on-demand service. Tell me about your project details.", link: "pod" },
      { q: "Do you make mobile wallpapers?", a: "Yes, I can create custom mobile wallpapers. Tell me the style, colors, or theme you want and I'll prepare options adapted to your device's resolution.", link: "mobile_wallpapers" },
    ] },
  ];

  const T = {
    title: "SHACKO Assistant",
    greeting: "Hi! I'm the SHACKO assistant.\n\nChoose a category to see the most common questions:",
    back: "← Back",
    clear: "🗑️ Clear",
    random: "🎲 More questions",
    chooseQuestion: "Choose a question:",
    send: "Send",
    notFound: "I couldn't find an exact answer. You can choose another question from the category, or check the FAQ section for more information.",
    placeholder: "Type here...",
    navConfirm:      (l) => `Here's the direct link to ${l}:`,
    navKeyword:      (l) => `You might be looking for ${l}. Here's the link:`,
    navGroupConfirm: (l) => `For ${l} I have several available sections. Which one interests you?`,
    navGroupKeyword: (l) => `Looking for something about ${l}? These are the available sections:`
  };

  const cats     = CATS;
  const t        = T;
  const navVerbs = NAV_VERBS;
  const { pages, groups } = SECTION_CONFIG;

  let currentCategory = null;

  function normalize(text) {
    return text.toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[¿?¡!.,;:()\"']/g, " ")
      .replace(/\s+/g, " ").trim();
  }

  const STOPWORDS = new Set(["a", "an", "and", "are", "as", "at", "be", "by", "can", "could", "do", "does", "for", "from", "have", "how", "i", "if", "in", "is", "it", "me", "my", "of", "on", "or", "should", "the", "there", "to", "what", "when", "where", "which", "who", "will", "with", "would", "you", "your", "offer", "make", "kind", "types"]);

  function tokens(text) {
    return [...new Set(normalize(text).split(" ")
      .filter(w => w && !STOPWORDS.has(w))
      .map(w => (w.length > 3 ? w.replace(/s$/, "") : w)))];
  }

  function findBestAnswer(userQuestion) {
    const q = normalize(userQuestion);
    if (q.length < 2) return null;
    const qt = tokens(q);
    let bestScore = 0, bestAnswer = null;
    cats.forEach(cat => cat.questions.forEach(item => {
      let score = 0;
      if (q === normalize(item.q)) score = 10;
      else {
        const it = tokens(item.q);
        const common = qt.filter(w => it.includes(w)).length;
        if (common) score = (2 * common) / (qt.length + it.length);
        (item.k || []).forEach(k => {
          const nk = normalize(k);
          if ((" " + q + " ").includes(" " + nk + " ")) score = Math.max(score, 0.6 + nk.length / 100);
        });
      }
      if (score > bestScore) { bestScore = score; bestAnswer = item.a; }
    }));
    return bestScore >= 0.5 ? bestAnswer : null;
  }

  function resolveDestination(q) {
    let bestPageKey = null, bestLen = 0;
    for (const key in pages) {
      for (const pat of pages[key].patterns) {
        const np = normalize(pat);
        if (np && q.includes(np) && np.length > bestLen) {
          bestLen = np.length; bestPageKey = key;
        }
      }
    }
    if (bestPageKey) return { type: "page", key: bestPageKey };

    let bestGroupKey = null, bestGroupLen = 0;
    for (const gkey in groups) {
      for (const pat of groups[gkey].patterns) {
        const np = normalize(pat);
        if (np && q.includes(np) && np.length > bestGroupLen) {
          bestGroupLen = np.length; bestGroupKey = gkey;
        }
      }
    }
    if (bestGroupKey) {
      const pageKeys = Object.keys(pages).filter(k => pages[k].group === bestGroupKey);
      if (pageKeys.length === 1) return { type: "page", key: pageKeys[0] };
      if (pageKeys.length > 1)  return { type: "group", group: bestGroupKey, pages: pageKeys };
    }
    return null;
  }

  function tryResolveNav(text, requireVerb) {
    const q = normalize(text);
    if (requireVerb) {
      const hasVerb = navVerbs.some(v => (" " + q + " ").includes(" " + normalize(v) + " "));
      if (!hasVerb) return null;
    }
    return resolveDestination(q);
  }

  function createChatUI() {
    const btn = document.createElement("div");
    btn.id = "shacko-chat-btn";
    btn.innerHTML = "💬";
    btn.title = t.title;
    btn.style.cssText = "position:fixed;bottom:24px;right:24px;width:56px;height:56px;background:#e85d04;color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;cursor:pointer;z-index:99999;box-shadow:0 4px 14px rgba(0,0,0,.35);transition:transform .2s,box-shadow .2s;";
    btn.onmouseover = () => { btn.style.transform = "scale(1.08)"; btn.style.boxShadow = "0 6px 20px rgba(232,93,4,.45)"; };
    btn.onmouseout  = () => { btn.style.transform = "scale(1)";    btn.style.boxShadow = "0 4px 14px rgba(0,0,0,.35)"; };

    const chat = document.createElement("div");
    chat.id = "shacko-chat-window";
    chat.style.cssText = "position:fixed;bottom:90px;right:24px;width:360px;max-width:95vw;height:520px;background:#1a1a1a;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.55);display:none;flex-direction:column;z-index:99999;overflow:hidden;border:1px solid #333;font-family:system-ui,-apple-system,sans-serif;";

    chat.innerHTML = `
      <div style="background:#e85d04;color:#fff;padding:12px 14px;font-weight:600;display:flex;justify-content:space-between;align-items:center;flex-shrink:0;">
        <span>${t.title}</span>
        <div style="display:flex;gap:10px;align-items:center;">
          <button id="shacko-clear" title="${t.clear}" style="background:transparent;border:none;color:#fff;cursor:pointer;font-size:15px;padding:2px 4px;">🗑️</button>
          <span id="shacko-chat-close" style="cursor:pointer;font-size:22px;line-height:1;padding:0 4px;">×</span>
        </div>
      </div>
      <div id="shacko-chat-messages" style="flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#161616;"></div>
      <div id="shacko-nav" style="padding:8px 12px;border-top:1px solid #333;display:none;gap:8px;background:#1a1a1a;flex-shrink:0;"></div>
      <div style="padding:10px 12px;border-top:1px solid #333;display:flex;gap:8px;background:#1a1a1a;flex-shrink:0;">
        <input id="shacko-chat-input" type="text" placeholder="${t.placeholder}" autocomplete="off" style="flex:1;padding:10px 12px;border-radius:10px;border:1px solid #444;background:#2a2a2a;color:#fff;outline:none;font-size:13.5px;">
        <button id="shacko-chat-send" style="background:#e85d04;color:#fff;border:none;padding:0 16px;border-radius:10px;cursor:pointer;font-weight:600;font-size:13.5px;">${t.send}</button>
      </div>`;

    document.body.appendChild(btn);
    document.body.appendChild(chat);

    const messages = chat.querySelector("#shacko-chat-messages");
    const input    = chat.querySelector("#shacko-chat-input");
    const sendBtn  = chat.querySelector("#shacko-chat-send");
    const closeBtn = chat.querySelector("#shacko-chat-close");
    const clearBtn = chat.querySelector("#shacko-clear");
    const nav      = chat.querySelector("#shacko-nav");

    function addMessage(text, isUser = false) {
      const div = document.createElement("div");
      div.style.cssText = "max-width:90%;padding:10px 13px;border-radius:14px;line-height:1.45;font-size:13.5px;white-space:pre-wrap;word-break:break-word;" +
        (isUser
          ? "align-self:flex-end;background:#e85d04;color:#fff;border-bottom-right-radius:4px;"
          : "align-self:flex-start;background:#2c2c2c;color:#eee;border-bottom-left-radius:4px;");
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
      return div;
    }

    function addLinkButton(pageKey) {
      const page = pages[pageKey];
      if (!page) return;
      const a = document.createElement("a");
      a.href = page.url;
      a.textContent = `${page.label} →`;
      a.style.cssText = "align-self:flex-start;display:inline-block;background:#e85d04;color:#fff;padding:9px 14px;border-radius:10px;text-decoration:none;font-size:13px;font-weight:600;margin-top:4px;transition:background .15s;";
      a.onmouseover = () => { a.style.background = "#c94f00"; };
      a.onmouseout  = () => { a.style.background = "#e85d04"; };
      messages.appendChild(a);
      messages.scrollTop = messages.scrollHeight;
    }

    function addGroupOptions(pageKeys) {
      const wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;gap:8px;margin-top:6px;";
      pageKeys.forEach(key => {
        const page = pages[key];
        if (!page) return;
        const a = document.createElement("a");
        a.href = page.url;
        a.textContent = `${page.label} →`;
        a.style.cssText = "background:#2c2c2c;color:#eee;border:1px solid #444;border-radius:12px;padding:11px 14px;font-size:13.5px;cursor:pointer;text-align:left;text-decoration:none;transition:background .15s,border-color .15s;font-weight:500;";
        a.onmouseover = () => { a.style.background = "#3a3a3a"; a.style.borderColor = "#e85d04"; };
        a.onmouseout  = () => { a.style.background = "#2c2c2c"; a.style.borderColor = "#444"; };
        wrap.appendChild(a);
      });
      messages.appendChild(wrap);
      messages.scrollTop = messages.scrollHeight;
    }

    function clearMessages() { messages.innerHTML = ""; }

    function chipStyle(primary = false) {
      return `background:${primary ? "#e85d04" : "#2c2c2c"};color:#fff;border:1px solid ${primary ? "#e85d04" : "#444"};border-radius:20px;padding:6px 12px;font-size:12.5px;cursor:pointer;transition:background .15s;`;
    }

    function showNav(showBack = true) {
      nav.style.display = "flex"; nav.innerHTML = "";
      if (showBack) {
        const b = document.createElement("button");
        b.textContent = t.back; b.style.cssText = chipStyle(true);
        b.onclick = () => showCategories();
        nav.appendChild(b);
      }
      if (currentCategory) {
        const b = document.createElement("button");
        b.textContent = t.random; b.style.cssText = chipStyle(false);
        b.onclick = () => showQuestions(currentCategory, true);
        nav.appendChild(b);
      }
    }
    function hideNav() { nav.style.display = "none"; nav.innerHTML = ""; }

    function showCategories() {
      currentCategory = null; hideNav(); clearMessages();
      addMessage(t.greeting);
      const wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;gap:8px;margin-top:6px;";
      cats.forEach(cat => {
        const b = document.createElement("button");
        b.type = "button";
        b.innerHTML = `${cat.icon}  ${cat.label}`;
        b.style.cssText = "background:#2c2c2c;color:#eee;border:1px solid #444;border-radius:12px;padding:11px 14px;font-size:14px;cursor:pointer;text-align:left;transition:background .15s,border-color .15s;";
        b.onmouseover = () => { b.style.background = "#3a3a3a"; b.style.borderColor = "#e85d04"; };
        b.onmouseout  = () => { b.style.background = "#2c2c2c"; b.style.borderColor = "#444"; };
        b.onclick = () => { currentCategory = cat.id; showQuestions(cat.id); };
        wrap.appendChild(b);
      });
      messages.appendChild(wrap);
      messages.scrollTop = messages.scrollHeight;
    }

    function showQuestions(catId, randomize = false) {
      const cat = cats.find(c => c.id === catId);
      if (!cat) return;
      clearMessages();
      addMessage(`${cat.icon} ${cat.label}\n\n${t.chooseQuestion}`);
      let list = [...cat.questions];
      if (randomize && list.length > 4) list = list.sort(() => Math.random() - 0.5).slice(0, Math.min(5, list.length));
      const wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;gap:7px;margin-top:6px;";
      list.forEach(item => {
        const b = document.createElement("button");
        b.type = "button"; b.textContent = item.q;
        b.style.cssText = "background:#2c2c2c;color:#eee;border:1px solid #444;border-radius:12px;padding:10px 13px;font-size:13px;cursor:pointer;text-align:left;transition:background .15s,border-color .15s;line-height:1.35;";
        b.onmouseover = () => { b.style.background = "#3a3a3a"; b.style.borderColor = "#e85d04"; };
        b.onmouseout  = () => { b.style.background = "#2c2c2c"; b.style.borderColor = "#444"; };
        b.onclick = () => showAnswer(item);
        wrap.appendChild(b);
      });
      messages.appendChild(wrap);
      showNav(true);
      messages.scrollTop = messages.scrollHeight;
    }

    function showAnswer(item) {
      clearMessages();
      addMessage(item.q, true);
      setTimeout(() => {
        addMessage(item.a);
        if (item.link) addLinkButton(item.link);
        showNav(true);
      }, 350);
    }

    function handleNavDestination(dest, confirmFn, keywordFn) {
      if (dest.type === "page") {
        addMessage(confirmFn(pages[dest.key].label));
        addLinkButton(dest.key);
      } else if (dest.type === "group") {
        addMessage(confirmFn(groups[dest.group].label));
        addGroupOptions(dest.pages);
      }
      showNav(true);
    }

    function handleSend() {
      const text = input.value.trim();
      if (!text) return;
      addMessage(text, true); input.value = ""; input.focus();
      setTimeout(() => {
        const navDest = tryResolveNav(text, true);
        if (navDest) return handleNavDestination(navDest, t.navConfirm, t.navGroupConfirm);

        const answer = findBestAnswer(text);
        if (answer) { addMessage(answer); showNav(true); return; }

        const kwDest = tryResolveNav(text, false);
        if (kwDest) return handleNavDestination(kwDest, t.navKeyword, t.navGroupKeyword);

        addMessage(t.notFound);
        addLinkButton("faq");
        showNav(true);
      }, 400);
    }

    sendBtn.onclick = handleSend;
    input.onkeydown = (e) => { if (e.key === "Enter") handleSend(); };
    clearBtn.onclick = () => { currentCategory = null; showCategories(); };
    btn.onclick = () => {
      const isOpen = chat.style.display === "flex";
      chat.style.display = isOpen ? "none" : "flex";
      if (!isOpen) {
        if (messages.children.length === 0) showCategories();
        setTimeout(() => input.focus(), 50);
      }
    };
    closeBtn.onclick = () => { chat.style.display = "none"; };

    showCategories();
  }

  function initShackoChat() {
    if (document.getElementById("shacko-chat-btn")) return;
    createChatUI();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShackoChat);
  } else {
    initShackoChat();
  }
})();