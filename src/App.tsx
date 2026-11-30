import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DataProvider } from './context/DataContext';
import { ThemeProvider } from './context/ThemeContext';
import { TranslationProvider } from './context/TranslationContext';
import { AdminPage } from './pages/AdminPage';
import { HomePage } from './pages/HomePage';
import { KaratasiPage } from './pages/KaratasiPage';
import { MasomoPage } from './pages/MasomoPage';
import { MaswaliPage } from './pages/MaswaliPage';
import { NyenzoPage } from './pages/NyenzoPage';

export function App() {
  return (
    <ThemeProvider>
      <TranslationProvider>
        <DataProvider>
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/masomo" element={<MasomoPage />} />
                <Route path="/maswali" element={<MaswaliPage />} />
                <Route path="/karatasi" element={<KaratasiPage />} />
                <Route path="/nyenzo" element={<NyenzoPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </DataProvider>
      </TranslationProvider>
    </ThemeProvider>
  );
}

export default App;
