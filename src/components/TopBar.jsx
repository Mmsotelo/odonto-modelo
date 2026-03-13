import { motion } from "framer-motion";
import { currentVariant } from "../config/theme";

export default function TopBar() {
  const topBar = currentVariant.topBar;

  if (!topBar) return null;

  return (
    <div className="bg-emerald-600 text-white overflow-hidden">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-center px-4 py-3 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="text-center text-sm font-medium tracking-[0.01em] text-white/95 sm:text-[15px]"
        >
          {topBar.text}
        </motion.p>
      </div>
    </div>
  );
}