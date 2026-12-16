/**
 * ============================================================
 *  SITE SETTINGS: edit this file to change the site's content.
 *  Email, booking link, services and portfolio all live here.
 * ============================================================
 */

export const site = {
  name: "Monca Solutions",
  url: "https://moncasolutions-website.vercel.app/", // TODO: change once the domain is live
  tagline: "AI marketing, automation and web/app development for growing businesses.",

  // TODO: replace with your real business email
  email: "moncasolutionsco@gmail.com",

  // TODO: replace with your Calendly link (calendly.com → copy your event link)
  calendlyUrl: "https://calendly.com/moncasolutionsco/30min",
};

export type Service = {
  id: string;
  title: string;
  summary: string;
  points: string[];
  icon: "megaphone" | "bot" | "code";
};

export const services: Service[] = [
  {
    id: "marketing",
    title: "Marketing & Growth",
    summary:
      "Ads, content and outreach that bring in new customers and help you get found online, tracked and improved every month.",
    points: [
      "Google & Meta ad campaigns",
      "Outreach and lead generation",
      "Review requests, replies and monitoring",
      "Monthly results reports",
    ],
    icon: "megaphone",
  },
  {
    id: "automation",
    title: "AI Agents & Automation",
    summary:
      "Chatbots that answer customers 24/7 and automations that take repetitive work off your team's plate.",
    points: [
      "Website, SMS and social chatbots",
      "Lead capture and instant follow-up",
      "Booking and scheduling agents",
      "Workflow and back-office automation",
    ],
    icon: "bot",
  },
  {
    id: "development",
    title: "Web & App Development",
    summary:
      "Fast, modern websites and custom apps that look great on every device, with hosting and care included.",
    points: [
      "Business websites and landing pages",
      "Custom web and mobile apps",
      "Dashboards and internal tools",
      "Hosting, updates and maintenance",
    ],
    icon: "code",
  },
];

export type Project = {
  client: string;
  industry: string;
  service: string;
  description: string;
  result: string;
  /** Optional link to the live project. Leave empty to hide the link. */
  link?: string;
  /** Set to false once this is a real project. Placeholders show a "Coming soon" tag. */
  placeholder?: boolean;
};

// TODO: replace these placeholders with real client work as it's completed
export const projects: Project[] = [
  {
    client: "Local Restaurant",
    industry: "Food & Hospitality",
    service: "Marketing & Growth",
    description:
      "Google Ads plus an automated review-request flow after every order.",
    result: "Case study coming soon",
    placeholder: true,
  },
  {
    client: "Home Services Company",
    industry: "Trades",
    service: "AI Agents & Automation",
    description:
      "A website chatbot that answers questions, qualifies leads and books estimates around the clock.",
    result: "Case study coming soon",
    placeholder: true,
  },
  {
    client: "Startup MVP",
    industry: "Technology",
    service: "Web & App Development",
    description:
      "A marketing site and a customer web app, designed, built and launched from scratch.",
    result: "Case study coming soon",
    placeholder: true,
  },
];

export const steps = [
  {
    title: "Free consultation",
    text: "A 30-minute call to learn how your business runs and where you want to grow.",
  },
  {
    title: "Clear plan",
    text: "A simple proposal with what we'll build, the timeline and a fixed price.",
  },
  {
    title: "Build & launch",
    text: "We build it fast, test it with you and launch in weeks, not months.",
  },
  {
    title: "Grow together",
    text: "Ongoing support, monthly reports and improvements as your business grows.",
  },
];
