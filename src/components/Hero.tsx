export default function Hero() {
    return (
        <section
            id="hero"
            // ADDED: overflow-hidden (This fixes the mobile gap)
            className="relative bg-white min-h-screen flex items-center justify-center text-center py-24 overflow-hidden"
        >
            {/* FIXED: w-[800px] -> w-full md:w-[800px] so it fits on phones */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full md:w-[800px] h-[500px] md:h-[800px] bg-blue-50 rounded-full blur-3xl -z-10 opacity-60" />

            <div className="container mx-auto px-4 relative z-10">
                <h1 className="text-6xl md:text-8xl font-bold leading-tight text-slate-900 max-w-5xl mx-auto tracking-tight">
                    High-Quality Foils for <span className="text-blue-900">Every Need</span>
                </h1>
                <p className="mt-8 text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
                    Innovating with precision, delivering excellence in every sheet. Engineered for the future of industry.
                </p>
                <div className="mt-12 flex flex-col md:flex-row gap-6 justify-center items-center">
                    <a
                        href="#products"
                        className="inline-block bg-blue-900 text-white hover:bg-slate-900 font-semibold py-4 px-10 rounded-full transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl hover:-translate-y-1"
                    >
                        Explore Products
                    </a>
                    <a
                        href="#contact"
                        className="inline-block bg-white text-blue-900 border border-blue-200 hover:border-blue-900 font-semibold py-4 px-10 rounded-full transition-all duration-300 ease-in-out"
                    >
                        Get a Quote
                    </a>
                </div>
            </div>
        </section>
    );
}