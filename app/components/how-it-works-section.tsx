"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { type HowItWorksStep, howItWorksSectionData } from "@/data";

const {
  title,
  badge,
  subtitle,
  steps: howItWorksSteps,
} = howItWorksSectionData;
export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative bg-[#F5FFFB] px-6 py-16 lg:px-8 overflow-hidden"
    >
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mb-4 text-center"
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
          className="md:text-[40px] text-4xl font-semibold  text-secondary mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {title}
        </motion.h2>

        <motion.p
          className="text-lg font-semibold text-accent max-w-3xl mx-auto text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {subtitle}
        </motion.p>

        {/* DESKTOP */}
        <div className="hidden lg:block py-10 my-16">
          <Timeline steps={howItWorksSteps} />
        </div>

        {/* MOBILE */}
        <div className="lg:hidden space-y-14 mt-10">
          <TimelineInMobile steps={howItWorksSteps} />
        </div>
      </div>
    </section>
  );
}

function Timeline({ steps }: { steps: HowItWorksStep[] }) {
  return (
    <div className="flex w-full">
      {steps.map(({ id, step, title, description }, index) => {
        // Logic: "Even" items (0, 2) have content BELOW. "Odd" items (1, 3) have content ABOVE.
        const isEven = index % 2 === 0;
        const isLast = index === steps.length - 1;

        return (
          <div key={id} className="relative flex-1 flex flex-col items-center">
            {/* === TOP SECTION === */}
            <div className="h-48 flex flex-col justify-end items-start pb-4 px-2">
              {!isEven && (
                <>
                  <div className="mb-6">
                    <div className="flex">
                      <Image
                        src={`/images/how-it-works/${step}.svg`}
                        alt={title}
                        width={21}
                        height={21}
                        className="mb-3"
                      />
                    </div>
                    <h3 className="font-semibold text-secondary text-lg md:text-xl mb-2">
                      {title}
                    </h3>
                    <p className="text-base font-medium text-accent leading-relaxed">
                      {description}
                    </p>
                  </div>
                  <span className="bg-[#16A772] text-white px-3 py-1.5 text-sm rounded-full shadow-md">
                    STEP {step}
                  </span>
                </>
              )}
            </div>

            {/* === CENTER TIMELINE === */}
            <div className="relative flex items-center justify-start w-full">
              {/* The Connector Line (Absolute to span full width of this segment) */}
              {/* We hide the right half of the line for the last item so it doesn't trail off */}
              {/* {!isLast && ( */}
              <div className="absolute left-0 w-full top-1/2 -translate-y-1/2 px-4">
                <div className="w-full border-t-2 border-dashed border-slate-300" />
              </div>
              {/* )} */}

              {/* The Dot */}
              <div className="relative z-10 h-6 w-6 rounded-full bg-white border-[3px] border-[#16A772] shrink-0" />
            </div>

            {/* === BOTTOM SECTION === */}
            <div className="h-48 flex flex-col justify-start items-start pt-4 px-2">
              {isEven && (
                <>
                  <span className="bg-[#16A772] text-white px-3 py-1.5 text-sm rounded-full shadow-md">
                    STEP {step}
                  </span>
                  <div className="mt-6">
                    <div className="mb-3 flex">
                      <Image
                        src={`/images/how-it-works/${step}.svg`}
                        alt={title}
                        width={21}
                        height={21}
                      />
                    </div>
                    <h3 className="font-semibold text-secondary text-lg md:text-xl mb-2">
                      {title}
                    </h3>
                    <p className="text-base font-medium text-accent leading-relaxed">
                      {description}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TimelineInMobile({ steps }: { steps: HowItWorksStep[] }) {
  return (
    <div className="flex w-full">
      <div className="flex flex-col items-start border-l-2 border-dashed border-slate-300 relative px-6">
        {steps.map(({ id, step, title, description }, index) => {
          return (
            <div key={id} className="mb-12 last:mb-0 relative flex items-start">
              {/* Dot */}
              <div className="absolute -left-10 h-6 w-6 rounded-full bg-white border-4 border-[#16A772] z-10" />

              {/* Content */}
              <div>
                <span className="bg-[#16A772] text-white px-6 py-2 rounded-full font-medium shadow-md mb-3">
                  STEP {step}
                </span>
                <div className="my-3">
                  <Image
                    src={`/images/how-it-works/${step}.svg`}
                    alt={title}
                    width={21}
                    height={21}
                  />
                </div>
                <h3 className="font-semibold text-secondary text-xl mb-2">
                  {title}
                </h3>
                <p className="font-medium text-accent leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
