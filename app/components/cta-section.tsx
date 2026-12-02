"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CTAData } from "@/data";

const { title, description } = CTAData;
const CTA = "Get Started Free";
const REGISTER_URL = "https://register.mediapulse.hyperjump.tech";

export function CTASection() {
  return (
    <section
      className="relative overflow-hidden px-6 py-16 lg:px-8 lg:py-24"
      style={{
        background: "linear-gradient(90deg, #29A3A3 0%, #17A773 100%)",
      }}
    >
      <motion.div
        className="absolute -top-32 -left-32 w-96 h-96 bg-white/20 blur-3xl rounded-full"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-0 right-0 w-md h-112 bg-white/10 blur-3xl rounded-full"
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
          <h2 className="text-3xl md:text-[40px] font-semibold tracking-tight text-white mb-6">
            {title}
          </h2>

          <motion.p
            className="mx-auto max-w-4xl text-lg font-semibold leading-8 text-white/90"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
          >
            {description}
          </motion.p>

          <Button
            asChild
            className="rounded-lg text-[#16A772] cursor-pointer hover:bg-white/90 bg-white mt-6 py-3 px-6"
          >
            <a href={REGISTER_URL}>{CTA}</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
