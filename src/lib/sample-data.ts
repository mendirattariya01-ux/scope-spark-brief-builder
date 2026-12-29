import type { ScopeAnalysis } from "./scope-types";

/** A realistic vague client request, used for the demo and as a starting example. */
export const SAMPLE_REQUEST = `Hi! We run a small chain of yoga studios (3 locations) and we need a new website. Our current one looks really dated and people complain they can't book classes on their phone.

We want something modern and calming, with online class booking and maybe memberships too. It should work with the system we already use for schedules. We'd also like a blog and some way to sell gift cards.

We're hoping to launch before the summer rush. Budget is flexible but we don't want to overspend. Let me know what you need from us!

— Priya, Stillwater Yoga`;

/** Pre-written demo analysis. Shown only with a "Demo data" label, never as AI output. */
export const SAMPLE_ANALYSIS: ScopeAnalysis = {
  projectTitle: "Stillwater Yoga — Website Redesign",
  summary:
    "A three-location yoga studio chain wants a modern, mobile-friendly website with class booking, a blog and gift cards, launching before summer.",
  confirmed: [
    { title: "New website for 3 studio locations", detail: "Replaces the current site, which the client describes as dated." },
    { title: "Mobile-friendly class booking", detail: "Customers must be able to book classes from their phone." },
    { title: "Modern, calming visual style", detail: "The client explicitly asked for a modern and calming look." },
    { title: "Blog", detail: "A blog section is requested as part of the site." },
    { title: "Gift card sales", detail: "The site needs a way to sell gift cards." },
  ],
  unclear: [
    { title: "Memberships", detail: "Mentioned as \"maybe\" — not clear if this is in scope for launch." },
    { title: "Integration with the existing schedule system", detail: "The system is not named, so the integration effort is unknown." },
    { title: "Launch date", detail: "\"Before the summer rush\" does not give a specific deadline." },
    { title: "Budget", detail: "Described as flexible, but no range is given." },
  ],
  missing: [
    { title: "Payment provider", detail: "No information on how bookings and gift cards will be paid for." },
    { title: "Content and photography", detail: "Not stated who supplies text, class descriptions and images." },
    { title: "Brand assets", detail: "No mention of an existing logo, colours or brand guidelines." },
    { title: "Decision maker and approval process", detail: "Unknown who signs off on designs and how many review rounds are expected." },
    { title: "Ongoing maintenance", detail: "No information on who updates and maintains the site after launch." },
  ],
  questions: [
    { question: "Should memberships be available at launch, or can they follow in a later phase?", relatesTo: "unclear", topic: "Memberships" },
    { question: "Which system do you currently use for class schedules, and do you have admin access to it?", relatesTo: "unclear", topic: "Schedule integration" },
    { question: "What exact date do you need the site live by?", relatesTo: "unclear", topic: "Launch date" },
    { question: "What budget range should we plan within?", relatesTo: "unclear", topic: "Budget" },
    { question: "How do you take payments today, and do you want to keep that provider?", relatesTo: "missing", topic: "Payments" },
    { question: "Who will provide the written content and photos for each studio?", relatesTo: "missing", topic: "Content" },
    { question: "Do you have a logo, colour palette or brand guidelines we should follow?", relatesTo: "missing", topic: "Brand" },
    { question: "Who gives final approval on design and content?", relatesTo: "missing", topic: "Approvals" },
    { question: "Who will update the site after launch — your team or us?", relatesTo: "missing", topic: "Maintenance" },
  ],
  brief: {
    overview:
      "Stillwater Yoga operates three studios and needs a new website to replace a dated one that does not support mobile booking. The new site should feel modern and calming, let customers book classes from any device, and support a blog and gift card sales.",
    objectives: [
      "Make class booking easy on mobile phones",
      "Refresh the brand's online presence with a modern, calming design",
      "Open a new revenue stream through online gift cards",
      "Launch ahead of the summer season",
    ],
    deliverables: [
      "Responsive website covering all three studio locations",
      "Online class booking connected to the existing schedule system",
      "Blog with an easy way to publish posts",
      "Gift card purchase flow",
      "Membership sign-up (pending confirmation)",
    ],
    requirements: [
      "Works well on phones, tablets and desktops",
      "Shows up-to-date class schedules for each location",
      "Secure online payments for bookings and gift cards",
      "Content can be updated by the studio team without a developer",
    ],
    timeline:
      "Target launch before the summer season. An exact date has not been confirmed; a typical plan would be 2 weeks discovery and design, 5 weeks build, and 1 week testing and launch.",
    unresolvedQuestions: [
      "Are memberships part of the launch scope?",
      "Which schedule system must the site connect to?",
      "What is the exact launch date and budget range?",
      "Who supplies content, photography and brand assets?",
    ],
  },
};
