export default function Products() {
    const products = [
        {
            name: "Gutter Liners",
            description: "Heavy-duty, UV-resistant plastic liners to waterproof aging gutters.",
            image: "https://via.placeholder.com/400x300/1e3a8a/e0f2fe?text=Gutter+Liner",
        },
        {
            name: "Roof Underlays",
            description: "Breathable yet waterproof membranes for pitched roofing protection.",
            image: "https://via.placeholder.com/400x300/172554/f0f9ff?text=Roof+Membrane",
        },
        {
            name: "Damp Proof Membranes",
            description: "Thick, puncture-resistant polyethylene for foundation moisture protection.",
            image: "https://via.placeholder.com/400x300/1d4ed8/eff6ff?text=DPM",
        },
        {
            name: "Facade Foils",
            description: "UV-stable colored foils for cladding and window profile wrapping.",
            image: "https://via.placeholder.com/400x300/2563eb/eff6ff?text=Facade+Foil",
        },
        {
            name: "Pond & Geo Liners",
            description: "Industrial-grade waterproofing for reservoirs and water management.",
            image: "https://via.placeholder.com/400x300/3b82f6/eff6ff?text=Geo+Liner",
        },
        {
            name: "Vapor Barriers",
            description: "High-performance air and vapor control layers for insulation systems.",
            image: "https://via.placeholder.com/400x300/60a5fa/eff6ff?text=Vapor+Barrier",
        }
    ];

    return (
        <section id="products" className="bg-slate-50 py-32">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-20">Construction & Waterproofing</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <div key={index} className="group bg-white rounded-[2rem] p-6 h-full border border-slate-100
            hover:-translate-y-2 hover:shadow-xl transition-all duration-300 ease-in-out cursor-default">
                            <div className="overflow-hidden rounded-2xl mb-6">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-800 transition-colors">
                                {product.name}
                            </h3>
                            <p className="text-slate-500 leading-relaxed">{product.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}