import directus from '@/lib/directus';
import { readItems } from '@directus/sdk';
import Image from 'next/image';

async function getHomepageData() {
    try {
        const [homepage, features] = await Promise.all([
            directus.request(readItems('homepage')),
            directus.request(readItems('features', {
                sort: ['order']
            }))
        ]);
        
        console.log("🚀 ~ getHomepageData ~ homepage:", homepage);
        console.log("🚀 ~ getHomepageData ~ features:", features);
        
        return {
            homepage: Array.isArray(homepage) ? homepage[0] : homepage,
            features: features || []
        };
    } catch (error) {
        console.error("🚀 ~ getHomepageData ~ error:", error);
        return { homepage: null, features: [] };
    }
}

export default async function HomePage() {
    const { homepage, features } = await getHomepageData();
    
    // Handle case when homepage collection is empty or has errors
    if (!homepage) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Homepage collection is empty</h1>
                    <p className="text-gray-600 mb-2">Please create the 'homepage' collection in Directus and add some data.</p>
                    <p className="text-sm text-gray-500">Expected fields: hero_title, hero_subtitle, hero_cta_text, hero_cta_link, hero_image</p>
                </div>
            </div>
        );
    }
    
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                {homepage.hero_image && (
                    <div className="absolute inset-0">
                        <Image
                            src={`https://firsttestproject.directus.app/assets/${homepage.hero_image}`}
                            alt="Hero background"
                            fill
                            className="object-cover opacity-20"
                        />
                    </div>
                )}
                <div className="relative z-10 container mx-auto px-4 py-20 text-center">
                    <h1 className="text-5xl font-bold mb-6">
                        {homepage.hero_title || 'Welcome to Our Website'}
                    </h1>
                    <p className="text-xl mb-8 max-w-2xl mx-auto">
                        {homepage.hero_subtitle || 'Discover amazing content powered by Directus CMS'}
                    </p>
                    {homepage.hero_cta_text && homepage.hero_cta_link && (
                        <a
                            href={homepage.hero_cta_link}
                            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                        >
                            {homepage.hero_cta_text}
                        </a>
                    )}
                </div>
            </section>

            {/* Features Section */}
            {features.length > 0 && (
                <section className="py-20 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Features</h2>
                            <p className="text-xl text-gray-600">Everything you need to succeed</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            {features.map((feature, index) => (
                                <div key={index} className="bg-white p-8 rounded-lg shadow-lg text-center">
                                    {feature.icon && (
                                        <div className="mb-4">
                                            <Image
                                                src={`https://firsttestproject.directus.app/assets/${feature.icon}`}
                                                alt={feature.title}
                                                width={64}
                                                height={64}
                                                className="mx-auto"
                                            />
                                        </div>
                                    )}
                                    <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                                    <p className="text-gray-600">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA Section */}
            <section className="py-20 bg-blue-600 text-white text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
                    <p className="text-xl mb-8">Join thousands of satisfied customers</p>
                    <a
                        href="/contact"
                        className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                    >
                        Contact Us
                    </a>
                </div>
            </section>
        </div>
    );
}
