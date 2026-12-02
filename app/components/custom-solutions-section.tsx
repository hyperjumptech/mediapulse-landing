"use client";

import { executivesData } from "@/data";
import { motion } from "framer-motion";
import Image from "next/image";

const { solutions, subtitle, title } = executivesData;

export function CustomSolutionsSection() {
  return (
    <section className="relative overflow-hidden bg-[#000B17] px-6 py-16 lg:px-8 lg:py-24">
      <motion.div
        className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/15 blur-3xl rounded-full"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-0 right-0 w-md h-112 bg-indigo-400/15 blur-3xl rounded-full"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.p
            className="text-sm font-semibold text-[#16A772] uppercase tracking-wide mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            {subtitle}
          </motion.p>

          <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white mb-6">
            {title}
          </h2>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-y-16 md:gap-x-10 md:grid-cols-2 xl:grid-cols-4 2xl:gap-x-5 justify-items-center max-w-7xl mx-auto">
        {solutions.map(({ id, title, description }) => (
          <div key={id} className="text-center 2xl:max-w-xs">
            <Image
              src={`/images/solutions/${id}.svg`}
              alt={title}
              width={103}
              height={100}
              className="mx-auto w-[200px] h-auto"
            />
            <h3 className="font-medium text-xl">{title}</h3>
            <p className="mt-5">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
