import { motion } from "framer-motion";
import { fadeUp, fadeLeft, fadeRight } from "../animations/variants";

export default function Hero() {
  return (
    <section className="relative bg-[#f5f2ed] pt-40 pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative">

        <div className="absolute top-[38rem] left-0 w-full h-[2px] bg-black/40" />

        <motion.img
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          src="https://images.pexels.com/photos/31159676/pexels-photo-31159676.jpeg"
          className="absolute right-0 top-32 w-[640px] h-[760px] object-cover"
        />

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-[3.8rem] leading-tight tracking-wide max-w-xl"
        >
          10 Greatest
          <br /> Guitar Players
          <br /> of All Time
        </motion.h1>

        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-20 ml-16 max-w-sm relative"
        >
          <p className="text-sm leading-7">
            Technique, originality, emotion, and cultural impact define guitar
            greatness across generations.
          </p>
          <div className="absolute -left-12 top-8 w-10 h-[2px] bg-black" />
        </motion.div>

        <div className="absolute right-0 top-[28rem] text-sm uppercase tracking-wide text-right space-y-3">
          <a>Youtube</a>
          <a>Facebook</a>
          <a>Twitter</a>
        </div>

        <div className="absolute left-[32rem] bottom-0 w-12 h-48 bg-[#c9b18b]/70" />
      </div>
    </section>
  );
}
