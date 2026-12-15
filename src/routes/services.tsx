import { createFileRoute } from '@tanstack/react-router';
import { ServicesContent } from '../components/portfolio/portfolio';
import { pageHead } from '../components/portfolio/metadata';
export const Route = createFileRoute('/services')({
 loaderDeps: ({ search }) => ({ lang: search.lang }),
 loader: ({ deps }) => ({ lang: deps.lang === 'en' ? 'en' as const : 'pt' as const }),
 head: ({ loaderData }) => pageHead(loaderData?.lang ?? 'pt', 2, '/services'),
 component: ServicesContent,
});
