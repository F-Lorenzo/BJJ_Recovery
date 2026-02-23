import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';

const Testimonials = () => {
    const trackRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<string[]>([]);

    useEffect(() => {
        const imageModules = import.meta.glob('../assets/testimonials/*.{jpeg,jpg,png,JPEG,JPG,PNG}', { eager: true });
        const imageUrls = Object.values(imageModules).map((mod: any) => mod.default);
        // Use 10 images
        setImages(imageUrls.slice(0, 10));
    }, []);

    useEffect(() => {
        if (images.length === 0 || !trackRef.current) return;

        const track = trackRef.current;
        const totalWidth = track.scrollWidth;

        // Clone the items for seamless infinite scroll
        // We'll create a GSAP animation that moves the track
        const animation = gsap.to(track, {
            x: `-${totalWidth / 2}px`,
            duration: 30, // Adjust speed here
            ease: "none",
            repeat: -1,
            modifiers: {
                x: gsap.utils.unitize((x) => parseFloat(x) % (totalWidth / 2))
            }
        });

        // Pause on hover
        track.addEventListener('mouseenter', () => animation.pause());
        track.addEventListener('mouseleave', () => animation.play());

        return () => {
            animation.kill();
        };
    }, [images]);

    return (
        <section className="py-24 bg-muted/5 overflow-hidden" id="testimonials">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold">Lo que dicen mis pacientes</h2>
                <p className="text-muted mt-2">Galería de resultados y sesiones.</p>
            </div>

            <div className="relative">
                <div
                    ref={trackRef}
                    className="flex gap-6 whitespace-nowrap cursor-pointer"
                    style={{ width: 'max-content' }}
                >
                    {/* Render images twice for seamless loop */}
                    {[...images, ...images].map((img, i) => (
                        <div key={i} className="w-[300px] md:w-[500px] flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src={img}
                                alt={`Resultado ${i + 1}`}
                                className="w-full h-auto object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
