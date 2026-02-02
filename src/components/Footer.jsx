import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";

export default function Footer() {
  return (
    <footer className="relative bg-[#1a1a1a] text-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-12 gap-10 items-center">

        {/* LEFT TEXT */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="col-span-4 text-sm leading-7"
        >
          Jazz, blues and rock influences shaped the evolution of modern guitar
          music across generations.
        </motion.div>

        {/* CENTER LOGO */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="col-span-4 flex justify-center"
        >
          <img
            src="https://images.pexels.com/photos/3428498/pexels-photo-3428498.jpeg"
            alt="Guitar logo"
            className="h-10 object-cover opacity-90"
          />
        </motion.div>

        {/* RIGHT SOCIAL */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="col-span-4 text-sm uppercase tracking-wide text-right space-y-2"
        >
          <a className="block hover:opacity-70">Facebook</a>
          <a className="block hover:opacity-70">Twitter</a>
          <a className="block hover:opacity-70">Instagram</a>
        </motion.div>
      </div>

      {/* SUBTLE BOTTOM LINE */}
      <div className="absolute bottom-10 left-6 right-6 h-px bg-white/20" />
    </footer>
  );
}
