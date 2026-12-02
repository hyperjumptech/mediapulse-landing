"use client";

import { motion } from "framer-motion";
import { keyFeaturesSectionData } from "@/data";
import Image from "next/image";
import { Heading } from "@/components/heading";

export function KeyFeaturesSection() {
  const { title, subtitle, steps, badge } = keyFeaturesSectionData;

  return (
    <section id="key-features" className="relative w-full py-20 px-6 bg-white">
      <div className="mx-auto max-w-7xl">
        <Heading title={title} subtitle={subtitle} badge={badge} />

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-[220px] sm:h-[300px] md:h-[380px] lg:h-[420px] overflow-hidden mb-10"
        >
          <Image
            src="/images/key-features/banner.svg"
            alt="Key Features"
            fill
            priority
            className="object-contain object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-10">
          {steps.map(({ id, title, description }) => (
            <motion.div key={id} className="group relative ">
              <div className="flex gap-4 flex-col items-start">
                <Image
                  src={`/images/key-features/${id}.svg`}
                  alt={title}
                  width={48}
                  height={48}
                  className="transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-3"
                />
                <h3 className="text-secondary font-semibold md:text-xl">
                  {title}
                </h3>
                <p className="text-[#646D82] leading-relaxed font-medium">
                  {description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
