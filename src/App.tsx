import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { EXTENSION_PRIVACY_PATH } from './config/site';
import { ExtensionPrivacyPage } from './pages/ExtensionPrivacyPage';
import { HomePage } from './pages/HomePage';
import {
  OnlineNotepadPage,
  OnlineToolsDirectoryPage,
  ResourceInfoPage,
  SiteMapPage,
} from './pages/DirectoryAndResourcePages';
import { ToolRouteResolver } from './pages/ToolPageRouter';

export const AppRoutes: React.FC = () => (
  <Layout>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/online-text-tools/" element={<OnlineToolsDirectoryPage />} />
      <Route path="/online-text-tools" element={<OnlineToolsDirectoryPage />} />
      <Route path="/sitemap/" element={<SiteMapPage />} />
      <Route path="/sitemap" element={<SiteMapPage />} />
      <Route path="/online-notepad/" element={<OnlineNotepadPage />} />
      <Route path="/online-notepad" element={<OnlineNotepadPage />} />
      <Route path="/apps/" element={<ResourceInfoPage page="apps" />} />
      <Route path="/apps" element={<ResourceInfoPage page="apps" />} />
      <Route path="/about/" element={<ResourceInfoPage page="about" />} />
      <Route path="/about" element={<ResourceInfoPage page="about" />} />
      <Route path="/privacy/" element={<ResourceInfoPage page="privacy" />} />
      <Route path="/privacy" element={<ResourceInfoPage page="privacy" />} />
      <Route path={EXTENSION_PRIVACY_PATH} element={<ExtensionPrivacyPage />} />
      <Route path="/terms/" element={<ResourceInfoPage page="terms" />} />
      <Route path="/terms" element={<ResourceInfoPage page="terms" />} />
      <Route path="*" element={<ToolRouteResolver />} />
    </Routes>
  </Layout>
);

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
