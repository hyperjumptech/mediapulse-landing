"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { whyChooseSectionData } from "@/data";

export function WhyUsSection() {
  const { title, badge, items } = whyChooseSectionData;

  return (
    <section className="relative w-full bg-white">
      <div className="relative rounded-tl-[200px] bg-[#000B17] py-20 px-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="
                absolute
                bottom-[-120px]
                right-[-160px]
                w-[380px]
                h-[380px]
                bg-[linear-gradient(180deg,#29A3A3_7%,#17A773_125.45%)]
                opacity-50
                blur-[100px]"
          />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-4 lg:text-left text-center"
              >
                <p className="text-sm font-semibold text-[#16A772] uppercase tracking-wide mb-3">
                  {badge}
                </p>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-white text-center lg:text-left text-4xl md:text-[40px] font-semibold mb-4"
              >
                {title}
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
              {items.map(({ id, title, description }, index) => (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="w-full"
                >
                  <Card className="h-full bg-[#252B31] border border-[#3E3E3E] transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[#16A772]/60 hover:shadow-[0_24px_48px_rgba(0,0,0,0.25)]">
                    <CardContent>
                      <h3 className="text-white font-semibold text-xl mb-3">
                        {title}
                      </h3>
                      <p className="text-white/80 text-base leading-relaxed font-medium">
                        {description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
