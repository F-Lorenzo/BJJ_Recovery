import logo from '../assets/logo.jpg';

const Footer = () => {
    return (
        <footer className="py-12 bg-background-light dark:bg-background-dark border-t border-primary/10">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="text-4xl lg:text-5xl font-bold mb-10">¿Listo para volver a tu mejor nivel?</h2>
                <div className="flex justify-center mb-16">
                    <a
                        className="bg-primary text-white px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 transition-transform flex items-center gap-3 group"
                        href="https://wa.me/5491138134230"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        SOLICITAR TURNO AHORA
                        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">send</span>
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-t border-primary/5 items-center">
                    <div className="flex items-center justify-center md:justify-start gap-4">
                        <img
                            alt="BJJ Recovery"
                            className="w-12 h-12 rounded-lg"
                            src={logo}
                        />
                        <div className="text-left">
                            <p className="font-bold">BJJ RECOVERY</p>
                            <p className="text-xs text-muted">Recuperación Consciente</p>
                        </div>
                    </div>

                    <div className="flex justify-center gap-6">
                        <a className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors" href="#">
                            <span className="material-symbols-outlined">camera</span>
                        </a>
                        <a className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors" href="#">
                            <span className="material-symbols-outlined">mail</span>
                        </a>
                        <a className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors" href="tel:+5491138134230">
                            <span className="material-symbols-outlined">call</span>
                        </a>
                    </div>

                    <div className="text-center md:text-right text-sm text-primary/50 dark:text-gray-500">
                        © {new Date().getFullYear()} BJJ RECOVERY. Todos los derechos reservados.
                    </div>
                </div>
            </div>

            {/* Floating Mobile Button */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:hidden z-50">
                <a
                    className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2"
                    href="https://wa.me/5491138134230"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <span className="material-symbols-outlined text-sm">calendar_month</span> SOLICITAR TURNO
                </a>
            </div>
        </footer>
    );
};

export default Footer;
