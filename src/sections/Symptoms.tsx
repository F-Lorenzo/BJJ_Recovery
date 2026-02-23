import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Symptoms = () => {
    const imgRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(imgRef.current, {
                scrollTrigger: {
                    trigger: imgRef.current,
                    scrub: 1,
                },
                rotation: 15,
                duration: 2
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <section className="py-24 bg-primary text-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-4xl font-bold mb-8">¿Sentís alguno de estos síntomas?</h2>
                    <ul className="space-y-4">
                        {[
                            "Lumbalgia crónica o aguda",
                            "Tortícolis y tensión en el cuello",
                            "Stress acumulado y fatiga mental",
                            "Pérdida de rango de movimiento"
                        ].map((symptom, index) => (
                            <li key={index} className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group">
                                <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-accent transition-colors">{index + 1}</span>
                                <span className="text-xl">{symptom}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-12 bg-accent/20 p-6 rounded-2xl border border-accent/30">
                        <p className="italic text-lg">"No ignores las señales de tu cuerpo. La prevención es la clave para la longevidad en cualquier disciplina."</p>
                    </div>
                </div>

                <div className="relative">
                    <img
                        ref={imgRef}
                        alt="Anatomía Terapéutica"
                        className="w-full max-w-md mx-auto rounded-full border-8 border-accent/20"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFST_Lne1WdzfFGaYdRc0-b8oOUP_hbv8oSBjBYYz_Zf-WB4RVar2w7PvtydzLi9NFngbvXNnpALyrKv41GiRZu5JEljak_2-puOUkvzI6FJViBSzm7Xe-MTH6NLidpcjjVyfDPj8HE6Eq8gmR7KMFNReDNcZiQMzBVAWKQ8aTxa8NeJuxNWhDWIuwc5j7FAOO7FOUBBIkMDpSu_uC2_I69VXIQ8z71uBuE6GtIlL0aIcoHt7F2N5Y9pk3buTupjZGWTSne2panfc"
                    />
                    <div className="absolute -bottom-6 -right-6 bg-accent p-8 rounded-2xl text-white shadow-2xl animate-bounce">
                        <span className="text-4xl font-bold">10+</span>
                        <p className="text-xs uppercase tracking-widest">Años de experiencia</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Symptoms;
