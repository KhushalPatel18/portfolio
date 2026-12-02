"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useInViewport } from "@/hooks/useInViewport";

const SkillsCanvas = dynamic(() => import("@/components/SkillsCanvas"), { ssr: false });

const Skills = () => {
    const { ref: containerRef, inView, hasEntered } = useInViewport({ rootMargin: "500px" });

    return (
        <section id="skills" className="py-20 relative overflow-hidden">
            <div className="container mx-auto px-6 h-full flex flex-col md:flex-row items-center">
                {/* Text Content */}
                <div className="w-full md:w-1/3 mb-12 md:mb-0 z-10">
                    <motion.h2
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-orbitron font-bold text-brand-white mb-6"
                    >
                        MY <span className="text-brand-purple">SKILLS</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-300 font-poppins text-lg leading-relaxed"
                    >
                        An ever-expanding universe of technologies I use to bring ideas to life.
                        Interact with the cloud to explore my tech stack.
                    </motion.p>
                </div>

                {/* 3D Cloud */}
                <div
                    ref={containerRef}
                    className="relative w-full md:w-2/3 h-[500px] cursor-grab active:cursor-grabbing bg-transparent"
                >
                    {hasEntered && <SkillsCanvas active={inView} />}
                </div>
            </div>
        </section>
    );
};

export default Skills;
