"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { servicesContentES } from "../data/services-content";

/**
 * Factual project results in our own voice. This replaced a testimonials
 * carousel whose quotes had no written record. Add a client quote only once
 * the client has approved the exact words in writing.
 */
export function ResultsSection() {
  const { results } = servicesContentES;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-white to-neutral-50"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-ocean-900 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {results.title}
        </motion.h2>

        <div className="h-1 w-24 bg-gradient-to-r from-teal-500 to-gold-500 mx-auto mb-12" />

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {results.items.map((item, index) => (
            <motion.li
              key={item.id}
              className="bg-white rounded-2xl shadow-lg p-8 border border-neutral-200"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <h3 className="text-xl font-bold text-ocean-900">{item.name}</h3>
              <p className="mt-1 text-sm font-medium text-neutral-600">
                {item.business}
              </p>
              <p className="mt-4 text-neutral-700 leading-relaxed">
                {item.result}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
