"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { aiSectionData } from "@/data";
import { Minus, Plus } from "lucide-react";
import { Heading } from "@/components/heading";

export function TechnologySection() {
  const { title, badge, subtitle, features } = aiSectionData;
  const [activeId, setActiveId] = useState<number | null>(
    features?.[0]?.id ?? null,
  );

  const toggle = (id: number) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative w-full py-20 px-6 bg-white">
      <div className="mx-auto max-w-7xl">
        <Heading title={title} subtitle={subtitle} badge={badge} />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden"
          >
            <Image
              src="/images/ai-images.svg"
              alt="Technology Preview"
              fill
              priority
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {features.map(({ id, title, description }, index) => {
              const isOpen = activeId === id;

              return (
                <div
                  key={id}
                  className={`pb-6 ${
                    index === features.length - 1
                      ? ""
                      : "border-b border-[#D4D4D4]"
                  }`}
                >
                  <button
                    onClick={() => toggle(id)}
                    className="w-full flex items-center justify-between text-left group cursor-pointer"
                  >
                    <h3 className="text-secondary font-semibold text-xl">
                      {title}
                    </h3>

                    <motion.span
                      animate={{ rotate: isOpen ? 0 : 180 }}
                      transition={{ duration: 0.25 }}
                    >
                      {isOpen ? (
                        <Minus className="h-5 w-5 text-secondary" />
                      ) : (
                        <Plus className="h-5 w-5 text-secondary" />
                      )}
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 text-accent font-medium leading-relaxed max-w-md">
                          {description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
