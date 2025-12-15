'use client';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="px-8">
      <section className="min-h-[80vh] flex flex-col justify-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-semibold max-w-3xl">
          Design that earns attention — and trust.
        </motion.h1>
        <p className="mt-6 max-w-xl">
          Rowdy Dogs is a graphic design studio crafting sharp, modern identities for brands that value clarity and confidence.
        </p>
      </section>

      <section className="py-24">
        <h2 className="text-3xl mb-8">Selected Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border p-8 hover:-translate-y-1 transition">Project One</div>
          <div className="border p-8 hover:-translate-y-1 transition">Project Two</div>
          <div className="border p-8 hover:-translate-y-1 transition">Project Three</div>
        </div>
      </section>
    </main>
  );
}