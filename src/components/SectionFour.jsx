import { motion } from "framer-motion";
import { fadeRight, fadeUp } from "../animations/variants";

export default function SectionFour() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-12 gap-10 items-center">

        {/* IMAGE */}
        <motion.img
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          src="https://images.unsplash.com/photo-1525201548942-d8732f6617a0"
          className="col-span-7 h-[560px] object-cover"
        />

        {/* TEXT */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="col-span-5 pl-6"
        >
          <h2 className="text-3xl mb-6">Steve Hackett</h2>
          <p className="text-sm leading-7">
            I always hoped that Genesis music would one day involve an orchestra.
            I’m proud to finally make that vision a reality.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
