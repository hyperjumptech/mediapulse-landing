"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { heroData } from "@/data";

const {
  ctaText,
  description,
  image,
  poweredBy: { icon, iconAlt, text },
  title,
} = heroData;
const REGISTER_URL = "https://register.mediapulse.hyperjump.tech";

export function HeroSection() {
  return (
    <section className="w-full bg-white rounded-br-[200px]">
      <div className=" max-w-7xl px-6 pt-30 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h1 className="md:text-5xl text-[40px] w-full font-semibold leading-tight text-secondary">
            {title}
          </h1>
          <p className="text-lg md:font-semibold font-normal text-accent leading-relaxed">
            {description}
          </p>
          <Button
            asChild
            className="rounded-lg bg-[#16A772] cursor-pointer hover:bg-teal-700 text-white px-6 py-3 text-sm font-semibold"
          >
            <a href={REGISTER_URL}>{ctaText}</a>
          </Button>
          <div className="flex gap-2">
            <Image src={icon} width={41} height={41} alt={iconAlt} />
            <p className="text-[#565656] max-w-3xs text-xs leading-relaxed">
              {text}
            </p>
          </div>
        </motion.div>

        <div className="flex justify-center items-start">
          <Image
            src={image.src}
            alt={image.alt}
            width={504}
            height={391}
            className="w-full h-auto max-w-md lg:max-w-full bg-[linear-gradient(180deg,#29A3A3_7%,#17A773_125.45%)] pt-5 px-3.5 rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}
