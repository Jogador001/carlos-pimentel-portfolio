import { createFileRoute } from '@tanstack/react-router';
import { ContactContent } from '../components/portfolio/portfolio';
import { pageHead } from '../components/portfolio/metadata';
export const Route = createFileRoute('/contact')({
 loaderDeps: ({ search }) => ({ lang: search.lang }),
 loader: ({ deps }) => ({ lang: deps.lang === 'en' ? 'en' as const : 'pt' as const }),
 head: ({ loaderData }) => pageHead(loaderData?.lang ?? 'pt', 4, '/contact'),
 component: ContactContent,
});
