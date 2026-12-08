import { useEffect } from 'react';
import { useLocation, useRoutes } from 'react-router-dom';
import routes from 'virtual:generated-pages-react';
import Layout from './components/layout';
import NotFound from './components/not-found';
import DefaultPage from './artifacts/default';
import './App.css'

// Browser tab titles, by path. Anything else is the "not found" page.
const titles: Record<string, string> = {
  '/': 'PauseCon',
  '/london-2026': 'PauseCon London 2026',
  '/brussels-2026': 'PauseCon Brussels 2026',
  '/london-2025': 'PauseCon London 2025',
  '/sponsor': 'Sponsor PauseCon',
};

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    document.title = titles[path] ?? 'Page not found – PauseCon';
  }, [pathname]);

  const customRoutes = [
    { path: '/', element: <Layout><DefaultPage /></Layout> },
    // default.tsx is the homepage above, so don't also serve it at /default
    ...routes.filter((route) => route.path !== 'default').map((route) => ({
      ...route,
      element: <Layout>{route.element}</Layout>,
    })),
    { path: '*', element: <NotFound /> },
  ];

  return useRoutes(customRoutes);
}

export default App;
