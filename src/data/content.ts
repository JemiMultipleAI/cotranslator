import type { Plan, PlanSection } from "@/types/pricing";

export const features = [
  {
    icon: "camera",
    title: "Simple",
    description: "No learning curve. Get translation straight away with a screenshot.",
  },
  {
    icon: "table",
    title: "Versatile",
    description: "Translate both text and tables from any file format with ease.",
  },
  {
    icon: "download",
    title: "Flexible",
    description: "Support various output formats. Minimize post-editing.",
  },
] as const;

export const heroHighlights = [
  "No credit card required",
  "500 free screenshots",
  "Setup in 30 seconds",
] as const;

export const howItWorks = [
  {
    step: "01",
    title: "Screenshot the content you want to translate",
    description:
      "Simply take a screenshot of the content you want to translate. You can place the original document in Word so you can check the original text and translation within the same window using Split View in Word.",
    image: "/how-it-works/show-0.png",
    caption: "Screenshot your selected text for translation.",
  },
  {
    step: "02",
    title: "Paste translation directly into your document.",
    description:
      "The text in the screenshot will be automatically recognised and translated according to your settings, and then sent to the clipboard for you to paste into a document within seconds.",
    image: "/how-it-works/show-1.png",
    caption: "Paste the content generated from CoTranslator into the background.",
    reversed: true,
  },
] as const;

export const outputFormats = [
  {
    name: "Normal",
    description: "Standard translation output preserved exactly as captured.",
    image: "/how-it-works/show-1.png",
  },
  {
    name: "Title",
    description: "Automatically converts translated text into title case.",
    image: "/how-it-works/show-2.png",
  },
  {
    name: "Capital",
    description: "Outputs the translation in all uppercase for rapid scanning.",
    image: "/how-it-works/show-3.png",
  },
  {
    name: "Original",
    description: "Keeps the original output ready for comparison and review.",
    image: "/how-it-works/show-4.png",
  },
] as const;

export const plans: Plan[] = [
  {
    key: "free",
    name: "Free Trial",
    highlight: "Get started right now",
    price: "US$0",
    period: "for 4 weeks",
    usage: "500 screenshots over four weeks",
    extras: [
      "No credit card required.",
      "Great for evaluating the full OCR and translation workflow before subscribing.",
    ],
    cta: "Get started",
    accent: "#5798ff",
    popular: false,
  },
  {
    key: "starter",
    name: "Starter",
    highlight: "Most popular choice",
    price: "US$15",
    period: "per month",
    usage: "500 screenshots per month",
    extras: [
      "Priority support for faster responses.",
      "Balanced for freelancers and boutique agencies handling recurring projects.",
    ],
    cta: "Choose Starter",
    accent: "#F2685C",
    popular: true,
  },
  {
    key: "professional",
    name: "Professional",
    highlight: "For those who need more",
    price: "US$30",
    period: "per month",
    usage: "1500 screenshots per month",
    extras: [
      "Free consultation for customised development and integrations.",
      "Perfect for localisation teams and agencies requiring scale and collaboration.",
    ],
    cta: "Go Professional",
    accent: "#5798ff",
    popular: false,
  },
];

export const planSections: PlanSection[] = [
  {
    title: "Usage quota",
    rows: [
      {
        label: "Screenshots included",
        values: { free: "500", starter: "500", professional: "1500" },
        suffix: { free: "over four weeks", starter: "per month", professional: "per month" },
        type: "quota",
      },
    ],
  },
  {
    title: "Core capabilities",
    rows: [
      { label: "Dual AI translation engines", values: { free: true, starter: true, professional: true }, type: "boolean" },
      { label: "Major language pairs support", values: { free: true, starter: true, professional: true }, type: "boolean" },
      { label: "Instant text translation", values: { free: true, starter: true, professional: true }, type: "boolean" },
      { label: "Automatic table detection", values: { free: true, starter: true, professional: true }, type: "boolean" },
      { label: "Advanced table review function", values: { free: true, starter: true, professional: true }, type: "boolean" },
      { label: "Multiple output format support", values: { free: true, starter: true, professional: true }, type: "boolean" },
      { label: "Date format switch", values: { free: true, starter: true, professional: true }, type: "boolean" },
      { label: "Glossary support", values: { free: true, starter: true, professional: true }, type: "boolean" },
      { label: "Business day customer support", values: { free: true, starter: true, professional: true }, type: "boolean" },
    ],
  },
  {
    title: "Extras & services",
    rows: [
      { label: "Priority support lane", values: { free: false, starter: true, professional: true }, type: "boolean" },
      { label: "Free consultation for customised development", values: { free: false, starter: false, professional: true }, type: "boolean" },
    ],
  },
  {
    title: "Purpose",
    rows: [
      {
        label: "Best suited for",
        values: {
          free: "Trying CoTranslator without commitment.",
          starter: "Freelancers & small teams running recurring jobs.",
          professional: "Translation teams that need scale and integration.",
        },
        type: "text",
      },
      {
        label: "Why teams pick this plan",
        values: {
          free: plans[0].extras,
          starter: plans[1].extras,
          professional: plans[2].extras,
        },
        type: "list",
      },
    ],
  },
];

export const testimonials = [
  {
    name: "Sarah Chen",
    role: "Business Analyst",
    content: "CoTranslator has revolutionized the way I handle translations. It's fast, accurate, and incredibly user-friendly.",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Data Scientist",
    content: "The table translation feature is a game-changer. It saves me hours of manual work every week.",
    rating: 5,
  },
  {
    name: "Emily Johnson",
    role: "Project Manager",
    content: "Finally, a translation tool that actually understands context and preserves formatting. Highly recommended!",
    rating: 5,
  },
] as const;

export const faqs = [
  {
    question: "How does CoTranslator work?",
    answer:
      "CoTranslator leverages advanced AI technology and powerful algorithms to accurately detect content and layouts within screenshot images. It seamlessly translates the content in the background, delivering the result to your clipboard within seconds, ready to be pasted into your document.",
  },
  {
    question: "What can I do with CoTranslator?",
    answer:
      "CoTranslator is the perfect solution for translating documents in uneditable formats, such as images or image-based PDFs, where extracting text or tables can be difficult. By combining advanced text and table recognition with AI translation, CoTranslator saves you a significant amount of time.",
  },
  {
    question: "Does CoTranslator have specific requirements for the format of the original document?",
    answer:
      "No. One of CoTranslator's key strengths is its ability to extract text and tables from any format. It works seamlessly with both editable documents (e.g., Word and Excel files) and non-editable formats (e.g., images and image-based PDFs). As long as the content is clearly visible, you can take a screenshot and let CoTranslator handle the rest.",
  },
  {
    question: "Does CoTranslator keep record of my translation?",
    answer:
      "No. CoTranslator does not store any of your translation data (screenshot images or text). All processing happens securely during your session.",
  },
  {
    question: "What languages are currently supported?",
    answer:
      "CoTranslator currently supports translations between any two of the following languages: Arabic, Chinese (Simplified & Traditional), Dutch, English, French, German, Greek, Hungarian, Indonesian, Italian, Japanese, Korean, Malay, Persian, Polish, Portuguese (Brazil & Portugal), Romanian, Russian, Spanish, Thai, Turkish, Ukrainian, Vietnamese.",
  },
  {
    question: "How does CoTranslator translate text?",
    answer:
      "Simply take a screenshot of the content you want to translate. The translation will be sent directly to your clipboard for immediate use.",
  },
  {
    question: "How does CoTranslator translate a table?",
    answer:
      "Take a screenshot of the table. Once processed, hit Review and the detected table layout will be displayed. You can either accept the layout or make necessary adjustments before pasting it directly into Word or Excel, or reviewing cell-by-cell for accuracy.",
  },
  {
    question: "How does the table review function work?",
    answer:
      "The table review feature groups cells with identical values so you only compare one set at a time. This makes verifying translations more manageable, especially for large or complex tables.",
  },
  {
    question: "Does CoTranslator support glossaries?",
    answer:
      "Yes. You can upload custom glossary CSV files for specific language pairs. Once enabled, the glossary applies to subsequent translations and can be toggled on or off anytime.",
  },
  {
    question: "What output options does CoTranslator provide?",
    answer:
      "CoTranslator offers multiple output styles: Normal, Title, Capital, and Original. These options are available for both text and tables, giving you flexibility in how translations appear.",
  },
  {
    question: "What is the date format switch function?",
    answer:
      "When your target language is English, CoTranslator lets you switch between American and international date formats automatically, saving time on manual adjustments.",
  },
  {
    question: "How accurate are the translations?",
    answer:
      "CoTranslator uses state-of-the-art AI translation models to deliver high-quality, contextually accurate output—comparable to professional services while being much faster.",
  },
] as const;
