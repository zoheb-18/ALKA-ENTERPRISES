import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import ServicePage from './ServicePage';
import AboutPage from './AboutPage';
import GuidesPage from './GuidesPage';
import SocietiesPage from './SocietiesPage';
import SouthMumbaiPage from './SouthMumbaiPage';
import { ProjectPage, WorkIndex } from './ProjectPages';

// Every page except home uses this entry; the <body> data attributes say which page it is.
const { service, project, page } = document.body.dataset;
const Page = service
  ? () => <ServicePage slug={service} />
  : project
    ? () => <ProjectPage slug={project} />
    : page === 'about'
      ? AboutPage
      : page === 'guides'
        ? GuidesPage
        : page === 'societies'
          ? SocietiesPage
          : page === 'south-mumbai'
            ? SouthMumbaiPage
            : WorkIndex;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>
);
