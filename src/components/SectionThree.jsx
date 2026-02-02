import { motion } from "framer-motion";
import { fadeUp, scaleIn } from "../animations/variants";

export default function SectionThree() {
  return (
    <section className="relative py-32 overflow-hidden">
      <motion.img
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        src="https://images.unsplash.com/photo-1507838153414-b4b713384a76"
        className="absolute right-0 top-40 w-[900px] opacity-30"
      />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-4 gap-6">
        {[1, 2, 3].map((i) => (
          <motion.img
            key={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            src={`https://images.unsplash.com/photo-1511671782779-c97d3d27a1d${i}`}
            className="h-[480px] object-cover"
          />
        ))}

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="col-span-1 text-sm leading-7 self-center"
        >
          Music connects artist and listener through emotion, not just
          technique.
        </motion.p>
      </div>
    </section>
  );
}
