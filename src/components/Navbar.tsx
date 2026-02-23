import { useState, useEffect } from 'react';
import logo from '../assets/logo.jpg';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10 dark:border-white/10 py-2' : 'bg-transparent py-4'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <img
                        alt="BJJ Recovery Logo"
                        className="w-10 h-10 object-contain rounded-lg"
                        src={logo}
                    />
                    <span className="font-display font-bold text-xl tracking-tight">BJJ RECOVERY</span>
                </div>

                <div className="hidden md:flex gap-8 items-center text-sm font-semibold uppercase tracking-widest text-primary dark:text-gray-200">
                    <a className="hover:text-accent transition-colors" href="#about">Nosotros</a>
                    <a className="hover:text-accent transition-colors" href="#services">Servicios</a>
                    <a className="hover:text-accent transition-colors" href="#testimonials">Testimonios</a>
                    <a
                        className="bg-primary text-white px-6 py-2.5 rounded-full hover:bg-opacity-90 transition-all shadow-lg hover:shadow-primary/20"
                        href="https://wa.me/5491138134230"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Solicitar Turno
                    </a>
                </div>

                <button className="md:hidden text-primary dark:text-white" id="menu-btn">
                    <span className="material-symbols-outlined">menu</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
