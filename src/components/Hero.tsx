import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import profilePic from './profile.jpg';

const Hero = () => {
  return (
    <section id="hero" className="relative overflow-hidden rounded-[32px] border border-slate-200/20 dark:border-white/10 bg-slate-50/90 dark:bg-white/5 p-6 shadow-glow shadow-slate-700/10 dark:shadow-blue-500/10 backdrop-blur-xl md:p-10 transition-colors duration-300">
      <div className="absolute inset-0 bg-hero-gradient dark:opacity-100 opacity-50" aria-hidden="true" />
      <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="order-2 space-y-6 text-center lg:order-1 lg:text-left"
        >
          <span className="inline-flex rounded-full border border-cyan/20 bg-cyan/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-cyan">
            Data Analyst | Insights | Business Intelligence
          </span>
          <div className="space-y-4 lg:max-w-xl">
            <p className="text-base font-medium uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
              Hello, I&apos;m
            </p>
            <h1 className="text-4xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-5xl">
              Ramya Abothula
            </h1>
            <p className="text-2xl font-semibold text-slate-700 dark:text-slate-200">
              Aspiring Data Analyst
            </p>
            <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
              I transform raw data into clear insights through analytics, visualization, and storytelling that support smarter business decisions.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:items-center sm:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-cyan px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan/90"
            >
              View My Projects
            </a>
            <a
              href={siteConfig.resume}
              download="Ramya_Data_Analyst_Resume.pdf"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 dark:border-white/10 bg-transparent dark:bg-white/5 px-6 py-3 text-sm font-semibold text-slate-900 dark:text-white transition hover:-translate-y-0.5 hover:border-cyan hover:text-cyan"
            >
              Download Resume
              <Download className="ml-2" size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 dark:border-white/10 bg-transparent dark:bg-white/5 px-6 py-3 text-sm font-semibold text-slate-900 dark:text-white transition hover:-translate-y-0.5 hover:border-cyan hover:text-cyan"
            >
              Contact Me
              <ArrowRight className="ml-2" size={18} />
            </a>
          </div>
        </motion.div>

        <div className="order-1 mx-auto w-full max-w-[380px] lg:order-2">
          <div className="relative mx-auto">
            <div className="mx-auto h-[268px] w-[268px] overflow-hidden rounded-full border-4 border-white/80 bg-slate-950/90 shadow-2xl shadow-blue-500/20 lg:h-[388px] lg:w-[388px]">
              <img
                src={profilePic}
                alt="Ramya Abothula"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
