"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { problemSectionData } from "@/data";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function ProblemSection() {
  const { title, subtitle, items, badge } = problemSectionData;

  return (
    <section
      className="relative w-full pt-20 px-6"
      style={{ background: "linear-gradient(90deg, #29A3A3 0%, #17A773 100%)" }}
    >
      <div className="mx-auto max-w-7xl">
        <Card className="bg-white mb-0 items-center flex-col flex md:rounded-t-3xl md:rounded-b-none rounded-t-xl rounded-b-none md:py-12">
          <div className="max-w-xl px-4 md:px-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm md:text-center font-semibold text-[#16A772] uppercase tracking-wide mb-3">
                {badge}
              </p>
            </motion.div>
            <motion.h2
              className="md:text-[40px] md:text-center text-3xl font-semibold text-secondary mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {title}
            </motion.h2>
            <motion.p
              className="text-lg md:text-center font-semibold text-accent max-w-3xl mx-auto md:mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              {subtitle}
            </motion.p>
          </div>

          <div className="mx-auto max-w-xl md:-mt-8 divide-y divide-border">
            {items.map(({ id, title, description }, index) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={cn(
                  "py-5 md:px-0 px-4 flex flex-col items-start border-b border-gray-200",
                  index === items.length - 1 && "border-none",
                )}
              >
                <Image
                  src={`/images/problem-icons/${id}.svg`}
                  alt={title}
                  width={48}
                  height={48}
                  className="mb-4 transition-transform duration-500 ease-out"
                />
                <h3 className="text-secondary font-semibold mb-2 text-base md:text-xl">
                  {title}
                </h3>
                <p className="text-accent font-medium leading-relaxed">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
