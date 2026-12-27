import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Search, Calendar, ArrowRight, ArrowUpRight, Tag, Linkedin } from "lucide-react";
import { linkedinPosts, linkedInProfileUrl } from "../data/linkedinPosts";

const categories = ["All Articles", "Leadership", "Growth Strategy", "Perspective"];

interface Article {
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  date: string;
  readTime: string;
  featured: boolean;
  image: string;
  sourceUrl?: string;
}

const articles: Article[] = [
  {
    title: "Not Everything Is Urgent. Not Everything Is Critical.",
    excerpt: "Leadership teaches you something no framework or job description prepares you for: not every problem deserves the same amount of your energy.",
    category: "Leadership",
    date: "September 2026",
    readTime: "7 min read",
    featured: true,
    image: "/images/covers/cover-1.jpg",
    sourceUrl: "https://www.linkedin.com/pulse/everything-urgent-critical-christiana-okyere-nelef",
    content: [
      "There is something leadership teaches you that no framework, MBA or job description quite prepares you for: Not every problem deserves the same amount of your energy.",
      "Over time, I have become increasingly aware of how easy it is to confuse importance with urgency. Everything arrives with a sense of immediacy. The message needs a response. The decision needs to be made. The issue needs attention. Someone needs an answer. Something has gone wrong. And before you realise it, you are moving from one reaction to another, carrying the weight of every issue as though it were yours to solve. That is exhausting.",
      "And more importantly, it is not sustainable. I have learned that one of the less discussed disciplines of leadership is knowing what deserves your energy; and what doesn't. Some things are genuinely urgent. Some are important but can wait. Some need your intervention. Some need delegation. Some need a conversation. Some need patience. And some simply need to be left alone. The challenge is developing the judgement to know the difference.",
      "Because chaos is contagious.",
      "When you are surrounded by pressure, uncertainty and competing demands, it is very easy to absorb the emotional temperature of the environment around you. Everyone is rushing, so you rush. Everyone is anxious, so you become anxious. Everyone wants an immediate answer, so you feel compelled to provide one. But leadership sometimes requires doing the opposite. Pause. Think. Separate the signal from the noise. Then respond; not react. Calm does not mean you don't care.",
      "It means you understand that your emotional state also affects the quality of your decisions.",
      "Not every battle needs to be won.",
      "This has probably been one of the harder lessons for me. There are things I can influence. Things I can change. Things I can negotiate. And things I simply cannot control. Leadership maturity is partly learning to distinguish between them. You can be accountable without carrying everything. You can care deeply without absorbing everything. You can be committed without being consumed. And sometimes, choosing not to engage is not weakness. It is wisdom.",
      "The leader has to survive the leadership.",
      "We talk a lot about resilience in leadership. But sometimes resilience is misunderstood as simply being able to endure more. More pressure. More responsibility. More difficult conversations. More uncertainty. More problems. I don't think that is the whole story. Perhaps resilience is also knowing when to step back. Knowing when to rest. Knowing when something can wait until tomorrow. Knowing when to disconnect.",
      "Knowing when to say, \u201CThis does not require me right now.\u201D Because there is a person behind every leadership title. And that person needs protecting too. Your health matters. Your relationships matter. Your peace matters. Your ability to wake up tomorrow with enough clarity and energy to continue matters. Leadership should not require you to lose yourself in the process of leading.",
      "Three questions I am learning to ask more often:",
      "Does this really need me? Does it need me now? What is the cost of giving it my energy? Those questions have changed the way I think about pressure. Not every email needs an immediate response. Not every disagreement needs to be resolved today. Not every problem needs to be solved personally. Not every difficult season needs to be navigated at full speed. Sometimes the most strategic thing you can do is slow down enough to see clearly.",
      "Because the work will always continue. There will always be another decision. Another challenge. Another deadline. Another mountain to climb. But I am learning that I don't have to climb every mountain today. Some can wait. Some can be delegated. Some are not mine to climb. And some are simply not mountains at all. Sometimes, they are just noise. Learning to tell the difference may be one of the most important, and underrated disciplines of leadership.",
      "Not just for performance. But for peace, perspective and staying whole while doing meaningful work."
    ]
  },
  {
    title: "I Started Tracking My Work. What I Discovered Changed How I Work.",
    excerpt: "For a long time, I measured my productivity by how much I was doing. Then I stopped to ask a harder question: what was the actual impact of my work?",
    category: "Leadership",
    date: "August 2026",
    readTime: "7 min read",
    featured: true,
    image: "/images/covers/cover-3.jpg",
    sourceUrl: "https://www.linkedin.com/pulse/i-started-tracking-my-work-what-discovered-changed-how-okyere-uky2f",
    content: [
      "For a long time, I measured my productivity by how much I was doing. The meetings I attended. The calls I made. The emails I responded to. The problems I solved. The reports I reviewed. The issues I followed up on.",
      "Like many professionals in demanding leadership roles, I had become very good at being busy.",
      "But during a period when I had to step back and reassess how I was working, I decided to do something different. I started tracking my work.",
      "Not simply to keep a record of what I had done, but to understand something more important: What was the actual impact of my work?",
      "I began looking at my activities through a different lens. What did I initiate? What did I move forward? What problem did I solve? What decision did I influence? What changed because I got involved? What value did the intervention create? And perhaps most importantly: Did this really require my time and attention?",
      "The exercise was surprisingly revealing. Some activities consumed significant amounts of time but produced very little measurable movement. Others took relatively little time but unlocked decisions, resolved bottlenecks, created opportunities, or moved an important project forward. That distinction changed the way I think about productivity.",
      "Activity is not the same as impact.",
      "We often reward ourselves; and sometimes evaluate our teams, based on activity. A full calendar can look like productivity. A long list of completed tasks can look like productivity. Being constantly available can look like productivity. But none of these necessarily tells us whether meaningful value was created.",
      "At leadership level, I have come to believe that the question should be different. Not: \u201CHow much did I do today?\u201D But: \u201CWhat moved because of what I did?\u201D That is a much harder question. And it forces you to become more intentional about where you spend your time.",
      "It also changes how you think about delegation. Not every problem needs an executive's attention. Not every meeting needs to have you in it. Not every decision needs to come to your desk. And not every urgent issue is necessarily an important one.",
      "The higher you move in an organisation, the more valuable your time becomes; but perhaps more importantly, the more valuable your judgement becomes. That means the goal cannot simply be to work harder. It has to be to ensure that your attention is directed towards the things where it can create the greatest value.",
      "This changed something else for me. I started thinking less about my workload and more about my work architecture. How do I structure my time so that I am spending enough of it on strategic thinking, important decisions, high-value interventions, relationships, problem-solving and projects that create measurable outcomes? How do I reduce the amount of time absorbed by routine activity that can be delegated, systemised or eliminated? How do I create enough space to think; not just react?",
      "These questions have changed how I approach my work today. I am increasingly interested in outcomes, not just outputs. Projects, not just tasks. Decisions, not just meetings. Impact, not just activity. And that has made me much more comfortable with doing less of some things so that I can do more of the things that actually matter.",
      "I don't think this is only an executive lesson. It applies to anyone who wants to become more intentional about their career or business. If you feel constantly busy, perhaps the first question isn't: \u201CHow can I fit more into my day?\u201D Perhaps it is: \u201CWhich of the things filling my day are actually creating value?\u201D Because sometimes the answer isn't that we need to work harder. Sometimes we need to work differently.",
      "And sometimes, before we can do that, we need to stop long enough to understand what our work is really producing. That is one of the most useful things I have learned from stepping back and taking a closer look at my own work. I am still refining it. But I now measure my work differently. Less by how full my day is. More by what moved because I was there."
    ]
  },
  {
    title: "Invest in Burkina Faso: A Journey of Discovery, Opportunity, and Connection",
    excerpt: "Behind every headline lies a living, breathing nation. What I saw at the inaugural Invest in Burkina Faso Forum reshaped my understanding of the country.",
    category: "Perspective",
    date: "October 2025",
    readTime: "6 min read",
    featured: true,
    image: "/images/covers/cover-2.jpg",
    sourceUrl: "https://www.linkedin.com/pulse/invest-burkina-faso-journey-discovery-opportunity-christiana-okyere-sckef",
    content: [
      "A few weeks ago, I received an invitation from the Embassy of Burkina Faso to participate in the inaugural Invest in Burkina Faso Forum, held under the auspices of President Ibrahim Traor\u00E9.",
      "At first, I was unsure of what to expect from Burkina Faso \u2014 particularly given the media narratives that often overshadow the country's true potential. Nonetheless, curiosity prevailed, and I decided to attend. I went with an open mind and modest expectations.",
      "From the moment I arrived, I was warmly welcomed. Despite the language barrier \u2014 as I do not speak French \u2014 the people of Burkina Faso were patient and genuinely made an effort to communicate in English, something not often seen on the Anglophone side of West Africa. From my airport pick-up to my hotel, I felt at home and at peace.",
      "Contrary to the assumptions I carried, I saw no signs of unrest \u2014 just ordinary people going about their daily lives, and a land filled with untapped potential waiting to be explored.",
      "The Invest in Burkina Faso Forum brought together government officials, international partners, and private-sector players from across the globe \u2014 with participation from 48 countries and over 1,000 delegates. It was inspiring to witness the government's commitment to creating an enabling environment for investors despite the country's challenges.",
      "I had the opportunity to be among the selected delegates who met with President Ibrahim Traor\u00E9. In his remarks, the President reaffirmed Burkina Faso's readiness for investment and gave his assurance of the government's commitment to protect investors' assets. He also pledged to make investment facilitation simpler and to eliminate corruption in the process of securing and managing investments.",
      "Discussions at the forum centered around agriculture, energy, mining, infrastructure, and digital transformation \u2014 sectors that represent the backbone of Burkina Faso's economic ambition. What stood out most for me was the leadership's clear message: Burkina Faso is open for business.",
      "There was a refreshing honesty about the country's realities, but equally, an unshakable determination to build a new narrative \u2014 one that focuses on productivity, innovation, and self-reliance.",
      "Beyond the forum, I had the opportunity to experience the heart of Burkinab\u00E9 culture. The warmth of the people is deeply rooted in humility and community. Whether at local restaurants, markets, or casual interactions, I was met with genuine smiles and kindness that transcended language.",
      "The food \u2014 rich in flavor and tradition \u2014 offered another layer of connection. From riz gras (a local rice dish) to poulet flamb\u00E9 and other traditional delicacies, every meal told a story of resilience and resourcefulness.",
      "During my stay, I visited several landmarks that reflect the country's deep sense of pride and history \u2014 including the Thomas Sankara Mausoleum, the National Museum of Burkina Faso, the National Broadcasting Station (RTB), the University Joseph Ki-Zerbo, and the Monument of National Heroes.",
      "Each site offered a window into the nation's journey \u2014 from its revolutionary past to its ongoing quest for growth and unity. The spirit of Thomas Sankara, a symbol of integrity, leadership, and African pride, is still very much alive in the people's hearts.",
      "This trip has reshaped my understanding of Burkina Faso. It reminded me that behind every headline lies a living, breathing nation \u2014 full of ideas, potential, and people eager to create their own future story.",
      "As I departed, I carried with me not just the memories of a well-organized forum, but also a renewed appreciation for the resilience, ambition, and warmth of the Burkinab\u00E9 people. Indeed, Burkina Faso is not just open for business \u2014 it is open to the world."
    ]
  },
  {
    title: "Nature\u2019s Majesty: Reflections from Canmore, Banff, and Lake Louise",
    excerpt: "A profound reminder of the beauty of creation and the greatness of God, experienced through the Canadian Rockies.",
    category: "Perspective",
    date: "June 2026",
    readTime: "5 min read",
    featured: true,
    image: "/images/covers/cover-1.jpg",
    content: [
      "Recently, I had the privilege of spending time in Canmore, Banff, and Lake Louise with my daughter and nephew. What was intended as a family outing became much more than a sightseeing trip. It became a profound reminder of the beauty of creation and the greatness of God.",
      "As we journeyed through the Canadian Rockies, I found myself continually in awe. The towering mountains stood like ancient monuments, their peaks reaching toward the heavens. The crystal-clear lakes reflected the surrounding landscape with such perfection that it often felt like looking into a painting rather than reality. Everywhere we turned, there was another breathtaking view that left us speechless.",
      "Standing atop Sulphur Mountain and gazing across the endless mountain ranges, I was reminded of how small we are in comparison to the vastness of God\u2019s creation. Human beings have accomplished remarkable things, yet no architect, engineer, or artist can truly replicate the grandeur of these landscapes. Nature displays a level of beauty, complexity, and power that points to a Creator far greater than ourselves.",
      "Lake Louise was particularly unforgettable. Its turquoise waters, framed by majestic mountains and glaciers, created a scene of remarkable serenity. In a world filled with noise, deadlines, and constant distractions, moments like these invite us to pause and appreciate the simple gift of being alive.",
      "What made the trip even more special was sharing it with my daughter and nephew. Watching them marvel at the scenery, take photographs, laugh, and explore reminded me that some of life\u2019s most valuable experiences are not material possessions but shared memories. Long after the trip is over, these moments will remain with us.",
      "Travel often broadens our perspective, but this journey did something deeper. It strengthened my appreciation for nature, renewed my sense of gratitude, and reinforced my faith. Every mountain, lake, forest, and valley seemed to tell the same story: that creation is magnificent, purposeful, and worthy of our stewardship and respect.",
      "As we left Banff and made our way home, I carried more than photographs and souvenirs. I carried a renewed sense of wonder. In a world that often moves too fast, nature has a way of slowing us down and reminding us of what truly matters.",
      "Canmore, Banff, and Lake Louise are undoubtedly among the most beautiful places I have ever visited. But beyond their scenic beauty, they offered a powerful lesson: when we take time to observe the wonders around us, we gain a deeper appreciation for life, for family, and for the greatness of God.",
      "For that, I am truly grateful."
    ]
  },
  {
    title: "The Fear of the Unknown Has Crippled Many Dreams",
    excerpt: "The inner journey\u2014overcoming hesitation and doubt.",
    category: "Growth Strategy",
    date: "June 2026",
    readTime: "4 min read",
    featured: true,
    image: "/images/covers/cover-2.jpg",
    content: [
      "I woke up this morning with a simple but striking thought:\nThe fear of the unknown has crippled more dreams than failure ever did.",
      "So many people are sitting on powerful ideas, clear visions, and burning desires, but they never take the first step. Not because they can\u2019t, but because they are afraid of what they don\u2019t know.",
      "They stay in jobs that drain them, because at least the salary comes every month.",
      "They remain in relationships that no longer serve them, because at least they\u2019re not alone.",
      "\u201cThey hold on to titles, positions, and routines that look \u2018safe,\u2019 even when their souls whisper, you were meant for more.\u201d",
      "But here\u2019s the truth: nothing new ever feels safe.",
      "Growth never happens in the comfort zone. \u201cEvery bold step \u2014 whether to start a business, change careers, relocate, or walk away from what\u2019s familiar \u2014 comes wrapped in uncertainty.\u201d",
      "If you\u2019re waiting for fear to disappear before you move, you\u2019ll wait forever. Courage isn\u2019t the absence of fear; it\u2019s deciding that something else matters more, your purpose, your peace, your potential.",
      "\u201cThe unknown is not your enemy \u2014 it is simply the part of your story you haven\u2019t written yet.\u201d",
      "So today, I challenge you: Take the step. Make the call. Start the dream. Walk away if you must. Because the moment you move, clarity begins to unfold. Be bold enough to find out what\u2019s on the other side of your fear. You might just find yourself, and the life you were always meant to live.",
      "\u201cBut dealing with fear is only the beginning. The real breakthrough comes when we align who we are with where we want to go. And that\u2019s where the conversation about ambition and organizational culture begins.\u201d"
    ]
  },
  {
    title: "Understanding Alignment Between Organizational Culture and Personal Ambition",
    excerpt: "The purpose journey\u2014finding your place, voice, and path. How to know if an organization\u2019s culture aligns with who you are and what you aspire to achieve.",
    category: "Growth Strategy",
    date: "December 2025",
    readTime: "7 min read",
    featured: true,
    image: "/images/covers/cover-3.jpg",
    content: [
      "In recent times, the word alignment has gained significant attention in executive conversations. Beyond being a buzzword, alignment represents the delicate balance between an organization\u2019s culture and an individual\u2019s goals, ethics, and ambition. For professionals, the critical question becomes: How do you know if an organization\u2019s culture aligns with who you are and what you aspire to achieve?",
      "The answer begins with clarity. Professionals must have a well-defined sense of their own values, long-term goals, and ethical boundaries. Without this foundation, it becomes difficult to evaluate whether an environment supports or stifles growth.",
      "An organization\u2019s culture aligns with your ambitions when:",
      "Its stated values are not only written on the wall but actively practiced in decision-making and leadership behavior.",
      "The environment challenges you to grow without forcing you to compromise your ethics.",
      "Your contributions are valued and connected to the larger purpose of the company.",
      "There is room for innovation, accountability, and recognition in ways that match your career aspirations.",
      "But alignment is not always permanent. It can shift with changes in leadership, strategy, or external pressures. The point to draw the curtains is when the misalignment becomes consistent and non-negotiable\u2014when staying in the environment demands that you betray your personal values, limit your ambitions, or compromise your professional identity.",
      "It is okay to move on when the cost of staying outweighs the benefits of leaving. Choosing to step away is not a failure; it is a sign of clarity, maturity, and commitment to your personal mission.",
      "Ultimately, alignment is not about finding a perfect fit\u2014it is about finding an environment where your ethics are respected, your goals are nurtured, and your ambitions are given room to flourish.",
      "My journey this year\u2014across countries, mindsets, and ambitions\u2014has taught me one thing: growth is not accidental. It is intentional. In 2026, choose environments, relationships, and opportunities that align with your highest potential."
    ]
  },
  {
    title: "Leadership Is Not About Order. It\u2019s About Clarity Inside Disorder.",
    excerpt: "Most leaders are trained to build and operate within structured environments. But occasionally, leadership requires stepping into situations where none of those tools exist in a reliable form. That is where the real test begins.",
    category: "Leadership",
    date: "June 2026",
    readTime: "8 min read",
    featured: true,
    image: "/images/covers/cover-1.jpg",
    content: [
      "I haven\u2019t written in a while, not because I had nothing to say, but because I was in the middle of rebuilding something.",
      "There is a particular kind of tension that comes with stepping into an environment that lacks structure, especially when you are wired for order. You see gaps immediately. You see inefficiencies. You see what should exist. And the instinct is to fix everything quickly, decisively, completely.",
      "But leadership does not reward that instinct.",
      "When I stepped into my current role earlier this year, the mandate was clear: drive structure, improve performance, and bring alignment across moving parts. What was less obvious was the starting point.",
      "Different teams operating at different speeds. Varying levels of discipline. Unclear processes. And, beneath all of that, people trying to do their best within the systems they had. It wasn\u2019t just an operational challenge. It was a human one. And that realization changed the approach.",
      "The turning point was simple, but not easy: I stopped trying to fix everything at once. Instead, I focused on creating clarity\u2014not perfect systems, but clarity. Clarity in priorities. Clarity in expectations. Clarity in communication.",
      "Because in the absence of structure, clarity becomes the first form of leadership.",
      "A few lessons have stayed with me through this process:",
      "1. Structure is a luxury. Clarity is a discipline. You may not always inherit well-built systems. But you can always create clarity in conversations, in direction, and in what matters now.",
      "2. Transformation is emotional before it is operational. People don\u2019t resist systems. They resist uncertainty. Alignment begins with understanding, not authority.",
      "3. Incremental progress builds credibility. In complex environments, small wins are not small. They are signals. They stabilize teams and create momentum where none existed.",
      "4. Leadership is not control. It is coordination. You are not there to impose order instantly. You are there to align people, pace, and priorities over time.",
      "5. Fulfilment comes from contribution, not completion. There is no clean finish line in transformation work. The reward is in seeing progress take hold, even in small, quiet ways.",
      "Eight weeks in, the work is still ongoing. It is still imperfect. But something is shifting. There is more direction, more alignment, and more ownership. Clarity is beginning to take shape and people are responding to it.",
      "Leadership, I\u2019m reminded, is not about walking into order. It is about building it deliberately, patiently, and often without the comfort of certainty."
    ]
  },
  {
    title: "December Reflections: A Journey Through Travel, Fear, and Alignment.",
    excerpt: "A 3-part reflection series inspired by experiences, challenges, and lessons from 2025. Centered on journey, courage, and alignment.",
    category: "Perspective",
    date: "December 2025",
    readTime: "14 min read",
    featured: true,
    image: "/images/covers/cover-2.jpg",
    content: [
      "As we enter the final month of the year, I want to share a 3-part reflection series inspired by my experiences, challenges, and lessons from 2025. These three articles, centered on journey, courage, and alignment, invite you to look at where you\u2019ve been, what has been holding you back, and where you want to go next.",
      "A Journey Through Scandinavia: Four Cities, Three Countries, Fourteen Days",
      "Stepping from Ghana\u2019s warmth into the crisp Scandinavian winter is always a shift\u2014a change of pace, of energy, of rhythm. This trip took me through Stockholm, Oslo, Copenhagen, and Malm\u00f6, a triangle of cities that share simplicity, structure, and an unspoken calm. Two weeks, four cities, each one adding a different texture to the experience.",
      "No matter how seasoned you are, travel still has a way of humbling you. It strips away comfort and hands you responsibility. Suitcase in one hand, navigating trains and platforms in the other, you quickly realize: abroad, you are your own backup plan.",
      "There\u2019s no culture on standby; efficiency rules the day. People mind their space, systems work as they should, and you must rise to the pace. It\u2019s not unkind, just different. And in its own way, empowering.",
      "Travel reminds you that independence isn\u2019t just a mindset; it\u2019s a practice.",
      "One thing hasn\u2019t changed in all my travels: the energy you bring shapes the experience you receive. Even in societies known for their quietness and reservation, I found that openness invites openness. A simple question for directions. A request for help with a machine. A calm conversation with a stranger on a flight.",
      "These small exchanges add warmth to the cold and remind you that kindness is truly universal, no matter the language or location.",
      "Scandinavia continues to amaze in subtle ways: Stockholm\u2019s grace. Oslo\u2019s modern stillness. Copenhagen\u2019s effortless movement. Malm\u00f6\u2019s quiet charm. It\u2019s the kind of region that makes you slow down, observe, and appreciate the balance between nature, design, and everyday life.",
      "This journey wasn\u2019t about discovery as much as it was about reinforcement\u2014a reminder of who I am in new environments, how I adapt, how I observe, and how I connect. A reminder that calm can coexist with movement, and that meaningful moments often come from the simplest interactions.",
      "As the trip ended, I realized it wasn\u2019t just about cities, it was about clarity. That journey didn\u2019t just change my scenery, it changed my perspective. It reminded me how much life exists outside our comfort zones."
    ]
  },
];

interface InsightsPageProps {
  onViewArticle?: (article: Article) => void;
}

export default function InsightsPage({ onViewArticle }: InsightsPageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = activeCategory === "All Articles" || article.category === activeCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredArticles = articles.filter((article) => article.featured);

  return (
    <main id="main-content" className="pt-20">
      {/* Hero */}
      <section className="relative h-[360px] lg:h-[440px] overflow-hidden bg-[#07182B]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-banner.jpg"
            alt=""
            aria-hidden="true"
            width={1600}
            height={900}
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.16)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07182B]/70 to-[#07182B]/90" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 h-full flex items-center">
          <div>
            <p className="text-[#CDA65C] text-sm tracking-widest uppercase mb-2 font-medium">
              Thought Leadership
            </p>
            <h1 className="text-4xl lg:text-5xl font-serif text-white tracking-tight">Insights</h1>
            <div className="w-24 h-px bg-[#CDA65C]/70 mt-4" />
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-white border-b border-gray-100 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? "bg-[#07182B] text-white shadow-md"
                    : "bg-[#F4EFE6] text-gray-600 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="relative w-full max-w-md mx-auto mt-5">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search articles..."
              aria-label="Search articles"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#F4EFE6] rounded-full text-sm text-[#07182B] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#CDA65C]/30 transition-all"
            />
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {activeCategory === "All Articles" && featuredArticles.length > 0 && (
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <p className="text-[#CDA65C] text-sm tracking-widest uppercase mb-4 font-medium">
                Featured
              </p>
              <h2 className="text-3xl font-serif text-[#07182B]">Latest Thinking</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {featuredArticles.map((article, index) => (
                <motion.article
                  key={article.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group cursor-pointer"
                  onClick={() => onViewArticle?.(article)}
                >
                  <div className="bg-[#F4EFE6] rounded-2xl overflow-hidden h-full hover:bg-[#07182B] transition-all duration-500 group">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07182B]/60 to-transparent" />
                    </div>
                    <div className="p-6 lg:p-8">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-[#CDA65C]/10 rounded-full text-[#CDA65C] text-xs font-medium group-hover:bg-[#CDA65C] group-hover:text-[#07182B] transition-colors">
                          {article.category}
                        </span>
                        <span className="text-gray-500 text-sm group-hover:text-white/60 transition-colors">
                          {article.readTime}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-[#07182B] mb-3 group-hover:text-white transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 mb-4 group-hover:text-white/70 transition-colors">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500 text-sm group-hover:text-white/60 transition-colors">
                          {article.date}
                        </span>
                        <span className="text-[#CDA65C] font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                          Read More
                          <ArrowRight size={16} />
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Articles */}
      <section ref={ref} className="py-16 lg:py-20 bg-[#F4EFE6] relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/background-pattern.jpg"
            alt=""
            aria-hidden="true"
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top opacity-30"
          />
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.15)]" />
          <div className="absolute inset-0 bg-[#F4EFE6]/80" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <h2 className="text-3xl font-serif text-[#07182B] text-center">
              {activeCategory === "All Articles" ? "All Articles" : activeCategory}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, index) => (
              <motion.article
                key={article.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group cursor-pointer"
                onClick={() => onViewArticle?.(article)}
              >
                <div className="bg-white rounded-xl overflow-hidden h-full hover:shadow-lg transition-shadow group">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      width={800}
                      height={500}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Tag size={14} className="text-[#CDA65C]" />
                      <span className="text-[#CDA65C] text-xs font-medium">{article.category}</span>
                    </div>
                    <h3 className="font-semibold text-[#07182B] mb-2 group-hover:text-[#CDA65C] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">{article.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {article.date}
                      </span>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No articles found matching your criteria. Try another word or category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Latest from LinkedIn */}
      <section className="py-16 lg:py-20 xl:py-24 bg-[#07182B] text-[#F4EFE6] relative overflow-hidden border-t border-[#EACF95]/15">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 60% at 85% 10%, rgba(205,166,92,0.16), transparent 65%), radial-gradient(ellipse 45% 55% at 5% 95%, rgba(205,166,92,0.08), transparent 70%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 lg:mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5"
          >
            <div>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-[#EACF95]/25 bg-[#0D2942]/70 px-4 py-1.5 mb-5">
                <Linkedin size={13} className="text-[#EACF95]" aria-hidden="true" />
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#EACF95] font-medium">From LinkedIn</span>
              </p>
              <h2 className="text-3xl lg:text-4xl font-serif text-[#F4EFE6]">Latest posts</h2>
              <p className="text-[#B2BDCA] mt-3 max-w-xl text-sm lg:text-base leading-relaxed">
                Short lessons from the work: leadership, delegation, industry and continuous learning.
              </p>
            </div>
            <a
              href={linkedInProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#EACF95] hover:text-[#F6E7C8] transition-colors group whitespace-nowrap self-start sm:self-auto"
            >
              Follow on LinkedIn
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
            </a>
          </motion.div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {linkedinPosts.map((post, index) => (
              <motion.article
                key={post.url}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col h-full rounded-2xl overflow-hidden border border-[#EACF95]/15 bg-[#0D2942]/70 hover:border-[#CDA65C]/60 hover:bg-[#0D2942] transition-all duration-500 hover:-translate-y-1 shadow-lg shadow-black/20"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#07182B]">
                    {post.images.length > 1 ? (
                      <div className="grid grid-cols-2 gap-0.5 w-full h-full">
                        {post.images.slice(0, 4).map((src) => (
                          <img
                            key={src}
                            src={src}
                            alt=""
                            width={400}
                            height={300}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />
                        ))}
                      </div>
                    ) : (
                      <img
                        src={post.image}
                        alt={post.imageAlt}
                        width={800}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07182B]/60 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#CDA65C] text-[#07182B] text-[10px] font-semibold uppercase tracking-widest">
                      {post.category}
                    </span>
                    {post.images.length > 1 && (
                      <span className="absolute bottom-4 right-4 px-2.5 py-1 rounded-full bg-[#07182B]/85 border border-[#EACF95]/25 text-[10px] font-medium text-[#F4EFE6] tracking-wide">
                        {post.images.length} photos
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col flex-1 p-6">
                    <div className="flex items-center gap-2 text-[11px] text-[#B2BDCA] tracking-wide mb-3">
                      <Calendar size={12} aria-hidden="true" />
                      <span>{post.date}</span>
                    </div>
                    <h3 className="font-serif text-xl text-[#F4EFE6] leading-snug mb-3 group-hover:text-[#EACF95] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#B2BDCA] leading-relaxed mb-6 flex-1">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#EACF95]">
                      Read on LinkedIn
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 lg:py-20 xl:py-24 bg-[#07182B]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-serif text-white mb-6">
              Subscribe to Executive Insights
            </h2>
            <p className="text-white/60 mb-8 max-w-2xl mx-auto">
              Receive thought leadership on business transformation, governance, and African enterprise directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                aria-label="Email address"
                className="flex-1 px-6 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-[#CDA65C] transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 bg-[#CDA65C] text-[#07182B] font-semibold rounded-lg hover:bg-[#B88B45] transition-colors"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
