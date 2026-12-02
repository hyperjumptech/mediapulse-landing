"use client";

import { motion } from "framer-motion";

export const Heading = ({
  badge,
  title,
  subtitle,
}: {
  badge?: string;
  title: string;
  subtitle?: string;
}) => {
  return (
    <>
      <motion.div
        className="md:text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-sm font-semibold text-[#16A772] uppercase tracking-wide mb-3">
          {badge}
        </p>
      </motion.div>
      <motion.h2
        className="md:text-[40px] text-4xl font-semibold text-secondary mb-4 md:text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {title}
      </motion.h2>
      <motion.p
        className="text-lg font-semibold text-accent max-w-3xl mx-auto md:text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        {subtitle}
      </motion.p>
    </>
  );
};
