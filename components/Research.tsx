"use client";

import { motion } from "framer-motion";
import { styles, research } from "@/constants";

export default function Research() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <p className={styles.sectionSubText}>Patents and publications</p>
        <h2 className={styles.sectionHeadText}>Research.</h2>
      </motion.div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {research.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="relative overflow-hidden border border-white/10 bg-black-100/80 px-6 py-7"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#915EFF] to-transparent" />
            <div className="flex items-center justify-between gap-3">
              <p className="text-[#915EFF] text-xs sm:text-sm font-semibold tracking-wider uppercase">
                {item.status}
              </p>
              <p className="text-secondary text-[13px]">{item.date}</p>
            </div>
            <h3 className="mt-3 text-white text-[20px] font-bold leading-tight">
              {item.title}
            </h3>
            <p className="mt-3 text-secondary text-[14px] leading-relaxed">
              {item.description}
            </p>
          </motion.article>
        ))}
      </div>
    </>
  );
}
