import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import logo from '../assets/logo.jpg';

const Hero = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(".reveal-text", {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                delay: 0.3
            });

            gsap.from("#hero-image-container", {
                x: 100,
                opacity: 0,
                duration: 1.5,
                ease: "power2.out"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="z-10" id="hero-content">
                    <img
                        alt="Logo"
                        className="w-32 h-32 mb-8 rounded-2xl shadow-lg"
                        src={logo}
                    />
                    <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 reveal-text">
                        ELIMINÁ TUS DOLORES Y RECUPERÁ TU <span className="text-accent">MOVIMIENTO</span>
                    </h1>
                    <p className="text-lg mb-10 text-primary/80 dark:text-gray-300 max-w-lg reveal-text">
                        Especialista en recuperación para atletas de alto rendimiento y personas que buscan bienestar diario. Masoterapia profesional con enfoque en deportes de combate.
                    </p>
                    <div className="flex flex-wrap gap-4 reveal-text">
                        <a
                            className="bg-primary text-white px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform inline-flex items-center gap-2"
                            href="https://wa.me/5491138134230"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            SOLICITAR TURNO <span className="material-symbols-outlined">calendar_today</span>
                        </a>
                        <a
                            className="border-2 border-primary/20 dark:border-white/20 px-10 py-4 rounded-xl font-bold text-lg hover:bg-primary/5 transition-colors"
                            href="#services"
                        >
                            Ver Servicios
                        </a>
                    </div>
                </div>

                <div className="relative h-full min-h-[500px] lg:min-h-[700px] flex items-center" id="hero-image-container">
                    <div className="w-full h-[90%] bg-muted/20 rounded-3xl absolute -right-12 top-10 -z-10 animate-pulse"></div>
                    <img
                        alt="Sesión de Masaje Profesional"
                        className="w-full h-full object-cover rounded-3xl shadow-2xl hero-image-clip"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyHvvgq7p30f-BJUZveAvLV22OEG0qhCZ6dcZfQCFkH8fzxxUhiQnvH2QP3DOTTuuUwIHsTeJ7JQFGpvYfXfjbj2xBxIpEnYPUJxSiNYh-oTcYlZBeOdyHndNBlahKq8JrU2lxMgK9NSlxV8iFN8nAPXDv0E09OY86jX8T9eZZ6xRVnufcKALDadXxOZkW4j0zdFdBNAIKyQ7eNbTpE-lNTpq811oVUADV5RRx9SxaolOPjH8h3vMOxT0fbWjwndyhcjppsA_VGxs"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
