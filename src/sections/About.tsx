import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(titleRef.current, {
                scrollTrigger: {
                    trigger: titleRef.current,
                    start: "top 80%",
                },
                opacity: 0,
                y: 50,
                duration: 1,
                ease: "power3.out"
            });

            gsap.from(".about-paragraph", {
                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top 80%",
                },
                opacity: 0,
                y: 30,
                stagger: 0.3,
                duration: 1,
                ease: "power3.out"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 bg-white/50 dark:bg-black/20" id="about">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">Experiencia Garantizada</span>
                <h2 ref={titleRef} className="text-3xl md:text-5xl font-bold mb-8">
                    La especialista <span className="italic text-muted">#1 en recuperación</span> para atletas y no atletas.
                </h2>
                <div ref={textRef} className="space-y-6 text-lg text-primary/70 dark:text-gray-400">
                    <p className="about-paragraph">Con años de experiencia en el tatami y en la camilla, entiendo exactamente lo que el cuerpo necesita después de una sesión intensa de entrenamiento o una semana cargada de estrés.</p>
                    <p className="about-paragraph">Nuestra metodología combina técnicas tradicionales con enfoques modernos para garantizar una recuperación profunda y duradera.</p>
                </div>
            </div>
        </section>
    );
};

export default About;
