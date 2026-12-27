export interface LinkedInPost {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  imageAlt: string;
  images: string[];
  url: string;
}

// Real posts from https://www.linkedin.com/in/christiana-okyere-1a264a17/
// Images are downloaded from the posts and saved in /public/images/linkedin/.
export const linkedInProfileUrl = "https://www.linkedin.com/in/christiana-okyere-1a264a17/";

export const linkedinPosts: LinkedInPost[] = [
  {
    title: "Leadership, Delegation and the Art of Getting Out of the Way",
    excerpt:
      "You agree on the outcome and the timeline. Then the execution begins, and every small decision comes back to you. What exactly did you delegate?",
    date: "29 November 2026",
    category: "Leadership",
    image: "/images/linkedin/delegation.jpg",
    imageAlt: "A team pushes a concrete block marked Progress while a leader watches",
    images: ["/images/linkedin/delegation.jpg"],
    url: "https://www.linkedin.com/posts/christiana-okyere-1a264a17_leadership-delegation-and-the-art-of-getting-activity-7532806197368983553-74eg",
  },
  {
    title: "An Unexpected Moment at Salt Forum 2026, Cannes",
    excerpt:
      "I stepped in to deliver the address of the Chamber of Salt Producers and Exporters Ghana on Ghana's salt opportunity. From natural potential to industry leadership.",
    date: "19 November 2026",
    category: "Industry",
    image: "/images/linkedin/saltforum-1.jpg",
    imageAlt: "Christiana Okyere speaks at the podium at Salt Forum 2026 in Cannes",
    images: [
      "/images/linkedin/saltforum-1.jpg",
      "/images/linkedin/saltforum-2.jpg",
      "/images/linkedin/saltforum-3.jpg",
      "/images/linkedin/saltforum-4.jpg",
    ],
    url: "https://www.linkedin.com/posts/christiana-okyere-1a264a17_saltforum2026-imformed-saltindustry-7529218398585683968-KMH3",
  },
  {
    title: "Artificial Intelligence for Beginners: Learning Never Ends",
    excerpt:
      "Leadership does not stop at experience. I took an introductory course on AI to understand how new technology can create value for the businesses we lead.",
    date: "14 July 2026",
    category: "Learning",
    image: "/images/linkedin/ai-learning.jpg",
    imageAlt: "Alison certificate for the Artificial Intelligence for Beginners course",
    images: ["/images/linkedin/ai-learning.jpg"],
    url: "https://www.linkedin.com/posts/christiana-okyere-1a264a17_continuouslearning-leadership-artificialintelligence-activity-7482915541159100416-oFmo",
  },
  {
    title: "Leadership Is Not About Order. It Is About Clarity Inside Disorder.",
    excerpt:
      "Most leaders are trained to work inside structured systems. But sometimes you must step into disorder. That is when clarity becomes the first form of leadership.",
    date: "22 March 2026",
    category: "Leadership",
    image: "/images/linkedin/leadership-order.jpg",
    imageAlt: "Illustration of a leader facing a busy team in a chaotic office",
    images: ["/images/linkedin/leadership-order.jpg"],
    url: "https://www.linkedin.com/posts/christiana-okyere-1a264a17_leadership-is-not-about-order-its-about-activity-7441560832616034304-Fysb",
  },
];
