import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Search, Calendar, ArrowRight, Tag } from "lucide-react";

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
    title: "Nature\u2019s Majesty: Reflections from Canmore, Banff, and Lake Louise",
    excerpt: "A profound reminder of the beauty of creation and the greatness of God, experienced through the Canadian Rockies.",
    category: "Perspective",
    date: "June 2026",
    readTime: "5 min read",
    featured: true,
    image: "https://res.cloudinary.com/dx1nrew3h/image/upload/v1798374130/1781976083392_iasdzy.png",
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
    image: "https://res.cloudinary.com/dx1nrew3h/image/upload/v1798374128/1765796132817_hy0htv.jpg",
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
