export type AboutBlogPost = {
  slug: string;
  category: string;
  title: string;
  date: string;
  author: string;
  description: string;
  image: string;
  imageAlt: string;
  paragraphs: { heading: string; body: string }[];
};

export const aboutBlogPosts: AboutBlogPost[] = [
  {
    slug: "building-a-beauty-community",
    category: "Inside the Hub",
    title: "Building a place where beauty businesses can grow",
    date: "24 November 2026",
    author: "Hair & Beauty Creative Hub Editorial Team",
    description:
      "Discover the thinking behind a shared salon and business-development space designed to help independent beauty professionals strengthen their craft and build sustainable businesses.",
    image: "/images/carousel/pexels-abraham-benjamin-2154693623-33351978.jpg",
    imageAlt: "Beauty professional at work in a salon setting",
    paragraphs: [
      {
        heading: "More than a place to work",
        body:
          "Hair & Beauty Creative Hub brings a professional salon environment together with practical learning and business-development support. The idea is simple: talented practitioners need more than technical skill to build a lasting business. They also need suitable facilities, reliable information, useful networks and opportunities to reach clients.",
      },
      {
        heading: "A shared foundation for independent talent",
        body:
          "The Hub is operated by Ngebe Holdings (Pty) Ltd in Belgravia, East London. Its shared-space approach gives independent professionals a place to focus on their services while exploring training, mentorship, branding and the everyday foundations of running a business.",
      },
      {
        heading: "Growing together",
        body:
          "A stronger beauty community is built through shared knowledge, professional standards and meaningful connections. The Hub aims to make those connections easier, while each practitioner remains responsible for their own service, clients and business decisions.",
      },
    ],
  },
  {
    slug: "healthy-hair-care-routine",
    category: "Hair Care",
    title: "A considered routine for healthier-looking hair",
    date: "24 November 2026",
    author: "Hair & Beauty Creative Hub Editorial Team",
    description:
      "A practical guide to understanding your hair and scalp, choosing a manageable routine and looking after hair between salon visits.",
    image: "/images/carousel/pexels-mirrorimages-10897179.jpg",
    imageAlt: "Close-up editorial photograph of a hair styling session",
    paragraphs: [
      {
        heading: "Start with your scalp and hair needs",
        body:
          "Hair texture, scalp condition, styling habits and chemical services all influence what a useful routine looks like. Pay attention to changes in dryness, irritation or breakage, and ask a qualified professional for advice when a concern persists.",
      },
      {
        heading: "Keep the basics consistent",
        body:
          "Choose cleansing and conditioning products suited to your hair, detangle gently and limit unnecessary heat or tension. Protective styles should feel comfortable, remain clean and be removed before they cause pulling or discomfort.",
      },
      {
        heading: "Make maintenance realistic",
        body:
          "A routine works best when it fits your lifestyle. Follow the aftercare guidance for salon services, protect hair from avoidable environmental stress and schedule maintenance based on your hair's needs rather than a one-size-fits-all timetable.",
      },
    ],
  },
  {
    slug: "the-details-that-shape-a-beauty-experience",
    category: "Beauty",
    title: "The details that shape a memorable beauty experience",
    date: "24 November 2026",
    author: "Hair & Beauty Creative Hub Editorial Team",
    description:
      "Explore how thoughtful consultations, consistent hygiene and clear communication help beauty professionals create a confident client experience.",
    image: "/images/carousel/pexels-mk_photoz-2149411980-33371306.jpg",
    imageAlt: "Beauty editorial image showing professional makeup artistry",
    paragraphs: [
      {
        heading: "Listen before recommending",
        body:
          "A useful consultation makes space for a client's preferences, expectations, sensitivities and relevant service history. Explain what is achievable, outline the process and agree on the result before beginning.",
      },
      {
        heading: "Let professional standards show",
        body:
          "Clean tools, prepared work surfaces, appropriate product handling and careful attention to hygiene are fundamental parts of a beauty service. Consistent routines protect both the client and the practitioner.",
      },
      {
        heading: "Build trust through the small things",
        body:
          "Punctuality, transparent pricing, clear aftercare and respectful follow-up all contribute to a positive experience. Technical skill matters, and so does the way clients are treated throughout the appointment.",
      },
    ],
  },
];

export const mockTestimonials = [
  {
    name: "Amara Ndlovu",
    comment: "A welcoming space with room to focus on my craft and keep learning.",
    image: "/images/carousel/pexels-abraham-benjamin-2154693623-33351978.jpg",
    imageAlt: "Portrait used as a sample testimonial avatar",
  },
  {
    name: "Lerato Mokoena",
    comment: "The shared facilities make it easier to give clients a professional experience.",
    image: "/images/carousel/pexels-mirrorimages-10897179.jpg",
    imageAlt: "Portrait used as a sample testimonial avatar",
  },
  {
    name: "Zanele Dlamini",
    comment: "I like the focus on both beauty skills and the business behind them.",
    image: "/images/carousel/pexels-mk_photoz-2149411980-33371306.jpg",
    imageAlt: "Portrait used as a sample testimonial avatar",
  },
  {
    name: "Thandiwe Khumalo",
    comment: "A useful environment for connecting with other independent professionals.",
    image: "/images/carousel/pexels-oye-2152098681-33170458.jpg",
    imageAlt: "Portrait used as a sample testimonial avatar",
  },
  {
    name: "Naledi Maseko",
    comment: "The emphasis on learning and good salon practice really stands out.",
    image: "/images/carousel/pexels-savage-photography-155346698-30448810.jpg",
    imageAlt: "Portrait used as a sample testimonial avatar",
  },
  {
    name: "Ayanda Cele",
    comment: "It feels like a place where a small beauty business can take its next step.",
    image: "/images/carousel/pexels-abraham-benjamin-2154693623-33351978.jpg",
    imageAlt: "Portrait used as a sample testimonial avatar",
  },
] as const;
