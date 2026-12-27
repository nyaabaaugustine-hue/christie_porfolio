import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Partners() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-16 lg:py-24 bg-[#04111F] overflow-hidden border-t border-[#EACF95]/10">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(205,166,92,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(205,166,92,0.03)_1px,transparent_1px)] bg-[length:56px_56px]" />
      <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 lg:mb-14"
        >
          <p className="text-[#CDA65C] text-sm tracking-widest uppercase mb-3 font-semibold">
            Partners &amp; Clients
          </p>
          <h2 className="text-3xl lg:text-4xl font-serif text-[#F4EFE6] leading-tight">
            Organisations I have worked with
          </h2>
          <div className="w-16 h-0.5 bg-[#CDA65C]/60 mx-auto mt-5" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="rounded-2xl bg-white p-3 sm:p-5 lg:p-6 border border-[#EACF95]/25 shadow-2xl shadow-black/30"
        >
          <img
            src="/images/partners.jpg"
            alt="Logos of partner organisations and clients, including Haiflow, Fox Cooling, SNV, CAMFED, Volta, Sigma Group, CAF, Cummins, Sparrow Technology, Air Namibia and others"
            className="w-full h-auto rounded-xl"
            loading="lazy"
            decoding="async"
          />
        </motion.div>
      </div>
    </section>
  );
}
