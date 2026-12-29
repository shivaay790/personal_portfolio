import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { TooltipProvider } from '@/components/ui/tooltip';
import HomeContent from '@/components/HomeContent';
import Consulting, { CONSULTING_DESCRIPTION, CONSULTING_TITLE } from '@/pages/Consulting';
import NotFound from '@/pages/NotFound';

const render = (path: string, page: JSX.Element) =>
  renderToStaticMarkup(
    <TooltipProvider>
      <StaticRouter location={path}>{page}</StaticRouter>
    </TooltipProvider>
  );

/** The same components visitors see, as plain HTML. scripts/prerender.mjs writes them into dist/. */
export const pages = [
  { file: 'index.html', html: render('/', <div className="min-h-screen bg-background"><HomeContent /></div>) },
  { file: 'consulting/index.html', html: render('/consulting', <Consulting />), title: CONSULTING_TITLE, description: CONSULTING_DESCRIPTION },
  { file: '404.html', html: render('/404', <NotFound />), title: 'Page not found | Shivaay Dhondiyal', ads: false },
];
