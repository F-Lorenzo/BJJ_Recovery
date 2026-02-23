import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Benefits = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".benefit-item", {
                scrollTrigger: {
                    trigger: ".benefit-item",
                    start: "top 90%",
                },
                scale: 0.9,
                opacity: 0,
                stagger: 0.2,
                duration: 0.8
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold mb-4">Beneficios de la Recuperación</h2>
                <div className="w-24 h-1 bg-accent mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="text-center benefit-item">
                    <span className="material-symbols-outlined text-6xl text-accent mb-6">health_and_safety</span>
                    <h4 className="text-2xl font-bold mb-2">Alivio de dolor</h4>
                    <p className="text-primary/60 dark:text-gray-400">Reduce la inflamación y el dolor muscular de forma inmediata.</p>
                </div>
                <div className="text-center benefit-item">
                    <span className="material-symbols-outlined text-6xl text-accent mb-6">cycle</span>
                    <h4 className="text-2xl font-bold mb-2">Mejor circulación</h4>
                    <p className="text-primary/60 dark:text-gray-400">Estimula el flujo sanguíneo para una reparación celular más rápida.</p>
                </div>
                <div className="text-center benefit-item">
                    <span className="material-symbols-outlined text-6xl text-accent mb-6">self_improvement</span>
                    <h4 className="text-2xl font-bold mb-2">Reducción de estrés</h4>
                    <p className="text-primary/60 dark:text-gray-400">Equilibra tu sistema nervioso y mejora la calidad del sueño.</p>
                </div>
            </div>
        </section>
    );
};

export default Benefits;
