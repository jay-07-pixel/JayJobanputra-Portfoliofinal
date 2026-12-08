import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ScrollAnimationWrapper from '../layout/ScrollAnimationWrapper';

const Experience: React.FC = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, {
    threshold: 0.15,
    once: false,
  });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.12,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 90, damping: 14 },
    },
  };

  return (
    <section id="experience" className="py-10 md:py-12 bg-dark-bg/50 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/0 via-glow-effect/10 to-dark-bg/0 opacity-50" />

      <div ref={sectionRef} className="container-section relative z-10">
        <ScrollAnimationWrapper animation="fadeIn">
          <h2 className="section-title">Experience</h2>
        </ScrollAnimationWrapper>

        <ScrollAnimationWrapper animation="fadeIn" delay={0.15}>
          <p className="text-center text-light-text/70 max-w-2xl mx-auto -mt-4 mb-12 text-sm md:text-base">
            Research internship and professional work in computer vision and AI-ML.
          </p>
        </ScrollAnimationWrapper>

        <motion.div
          className="flex flex-col gap-5 md:gap-6 max-w-4xl mx-auto"
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
        >
          <motion.article
            variants={item}
            whileHover={{ borderColor: 'rgba(0, 255, 231, 0.4)' }}
            className="bg-surface border border-primary/30 rounded-lg p-6 md:p-8 hover:border-primary/50 transition-colors duration-300"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="text-sm text-primary font-medium tracking-wide">
                Sep 2026 – Present
              </span>
              <span className="inline-flex items-center px-2.5 py-1 text-[11px] md:text-xs font-semibold tracking-wider uppercase text-primary bg-glow-effect border border-primary/30 rounded-md">
                Current
              </span>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-light-text mb-1">
              Research Intern
            </h3>
            <p className="text-light-text/85 text-sm md:text-base font-medium mb-1">
              JBM School of Health Sciences and Technology, IIT Guwahati
            </p>
            <p className="text-light-text/60 text-sm md:text-[15px] mb-5">
              2D and 3D Motion Analysis · Under Dr. Bhrigu Kumar Lahkar, Assistant Professor ·
              On-site · 6-month term
            </p>

            <ul className="space-y-3 text-light-text/80 text-sm md:text-[15px] leading-relaxed">
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                <span>
                  Selected for a 6-month, on-site research internship at IIT Guwahati, working on
                  2D and 3D motion analysis in the Computer Vision / AI-ML domain under faculty
                  supervision.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                <span>
                  Contributing to an active research project end-to-end — from experimentation
                  through a final report and project handover — while maintaining regular progress
                  reviews with the supervisor.
                </span>
              </li>
            </ul>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
