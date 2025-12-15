'use client';
import { motion } from 'framer-motion';

export default function Portfolio() {
  return (
    <main className="px-8 py-24">
      <motion.h1 initial={{opacity:0}} animate={{opacity:1}} className="text-4xl mb-12">
        Portfolio
      </motion.h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="border p-12">Brand Identity</div>
        <div className="border p-12">Digital Systems</div>
        <div className="border p-12">Campaign Design</div>
        <div className="border p-12">Creative Direction</div>
      </div>
    </main>
  );
}