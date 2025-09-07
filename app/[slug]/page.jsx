import directus from '@/lib/directus';
import { notFound } from 'next/navigation';
import { readItems } from '@directus/sdk';

async function getPage(slug) {
    console.log("🚀 ~ getPage ~ slug:", slug)
    try {
        const pages = await directus.request(readItems('pages', {
            fields: [{ slug }],
        }));
        console.log("🚀 ~ getPage ~ pages:", pages)
        // return pages[0];
        return pages.find(page => page.slug === slug);
    } catch (error) {
        notFound();
    }
}

export default async function DynamicPage({ params }) {
    console.log("🚀 ~ DynamicPage ~ params:", params)
    const page = await getPage(params.slug);
    console.log("🚀 ~ DynamicPage ~ page:", page)
    return (
        page && (
            <div>
                <h1>{page.title}</h1>
                <div dangerouslySetInnerHTML={{ __html: page.content }}></div>
            </div>
        )
    );
}
