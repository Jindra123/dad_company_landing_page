'use client'

import Image from 'next/image';
import { useTranslations } from 'next-intl';

export default function Products() {
    const t = useTranslations('Products');
    const products = [
        {
            name: t('GutterLinersName'),
            description: t('GutterLinersDescription'),
            // Seed: 'drainage' for water management vibe
            image: "https://picsum.photos/seed/drainage/400/300",
        },
        {
            name: t('RoofUnderlaysName'),
            description: t('RoofUnderlaysDescription'),
            // Seed: 'roofing'
            image: "https://picsum.photos/seed/roofing/400/300",
        },
        {
            name: t('DampProofMembranesName'),
            description: t('DampProofMembranesDescription'),
            // Seed: 'foundation' or 'concrete'
            image: "https://picsum.photos/seed/foundation/400/300",
        },
        {
            name: t('FacadeFoilsName'),
            description: t('FacadeFoilsDescription'),
            // Seed: 'facade' or 'architecture'
            image: "https://picsum.photos/seed/facade/400/300",
        },
        {
            name: t('PondGeoLinersName'),
            description: t('PondGeoLinersDescription'),
            // Seed: 'pool' or 'pond'
            image: "https://picsum.photos/seed/pool/400/300",
        },
        {
            name: t('VaporBarriersName'),
            description: t('VaporBarriersDescription'),
            // Seed: 'plastic' or 'foil'
            image: "https://picsum.photos/seed/foil/400/300",
        }
    ];

    return (
        <section id="products" className="bg-slate-50 py-32">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-20">{t('MainTitle')}</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <div key={index} className="group bg-white rounded-[2rem] p-6 h-full border border-slate-100 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 ease-in-out cursor-default">
                            <div className="overflow-hidden rounded-2xl mb-6">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    width={400}
                                    height={300}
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