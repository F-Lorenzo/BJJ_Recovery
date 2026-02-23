import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".service-card", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                },
                y: 60,
                opacity: 0,
                stagger: 0.2,
                duration: 0.8,
                ease: "power2.out"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 max-w-7xl mx-auto px-6" id="services">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                <div>
                    <h2 className="text-4xl font-bold">Tratamientos Especializados</h2>
                    <p className="text-muted mt-2">Personalizados según tus necesidades específicas.</p>
                </div>
                <div className="h-1 bg-accent/20 flex-1 mx-8 mb-4 hidden md:block"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="group bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-accent/30 service-card">
                    <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-4xl">physical_therapy</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Masajes Descontracturantes</h3>
                    <p className="text-primary/60 dark:text-gray-400 mb-6">Ideales para liberar tensiones profundas y mejorar el rendimiento muscular post-entrenamiento.</p>
                    <div className="flex items-center gap-2 text-accent font-bold group-hover:translate-x-2 transition-transform cursor-pointer">
                        Saber más <span className="material-symbols-outlined">arrow_forward</span>
                    </div>
                </div>

                <div className="group bg-primary text-white p-8 rounded-2xl shadow-xl md:scale-105 z-10 service-card">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 text-white group-hover:bg-white group-hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-4xl">spa</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Relajantes</h3>
                    <p className="text-white/80 mb-6">Un espacio para desconectar y reducir los niveles de cortisol, permitiendo que tu sistema nervioso se resetee.</p>
                    <div className="flex items-center gap-2 text-white font-bold group-hover:translate-x-2 transition-transform cursor-pointer">
                        Saber más <span className="material-symbols-outlined">arrow_forward</span>
                    </div>
                </div>

                <div className="group bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-accent/30 service-card">
                    <div className="w-16 h-16 bg-muted/10 rounded-2xl flex items-center justify-center mb-6 text-muted group-hover:bg-muted group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-4xl">dry_cleaning</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Ventosas (Cupping)</h3>
                    <p className="text-primary/60 dark:text-gray-400 mb-6">Técnica milenaria para mejorar la circulación sanguínea y acelerar la regeneración de tejidos.</p>
                    <div className="flex items-center gap-2 text-muted font-bold group-hover:translate-x-2 transition-transform cursor-pointer">
                        Saber más <span className="material-symbols-outlined">arrow_forward</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
