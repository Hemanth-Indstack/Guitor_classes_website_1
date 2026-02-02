
import { motion } from "framer-motion";
import { flipInX, fadeLeft } from "../animations/variants";

export default function SectionSix() {
  return (
    <section className="relative py-40 overflow-hidden bg-[#f0ede7]">

      {/* SLAB */}
      <div className="absolute left-20 bottom-24 w-96 h-44 bg-[#c9b18b]/70" />

      {/* BACK IMAGE */}
      <motion.img
        variants={fadeLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        src="https://images.pexels.com/photos/9717785/pexels-photo-9717785.jpeg"
        className="absolute right-0 top-20 w-[720px] h-[520px] object-cover opacity-60"
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          variants={flipInX}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-md"
        >
          <h2 className="text-3xl mb-6">Happy Birthday, Jimmy Page</h2>
          <p className="text-sm leading-7">
            His solos redefined guitar expression and shattered every rule of
            what a guitar could do.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
