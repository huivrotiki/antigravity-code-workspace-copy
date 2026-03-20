import { useState, useCallback } from 'react';
import { SettingsProvider } from './contexts/SettingsContext';
import { WorksProvider } from './contexts/WorksContext';
import { AdminProvider } from './contexts/AdminContext';
import GrainOverlay from './components/GrainOverlay';
import OrbBackground from './components/OrbBackground';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import SoundToggle from './components/SoundToggle';
import Nav from './components/Nav';
import Hero from './components/Hero';
import SeriesBar from './components/SeriesBar';
import Gallery from './components/Gallery';
import Viewer from './components/Viewer';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';
import AdminPanel from './components/admin/AdminPanel';
import EditWorkModal from './components/admin/EditWorkModal';

export default function App() {
  const [toastMsg, setToastMsg] = useState('');
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerWorkId, setViewerWorkId] = useState(null);
  const [editWorkId, setEditWorkId] = useState(null);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2200);
  }, []);

  const openViewer = useCallback((workId) => {
    setViewerWorkId(workId);
    setViewerOpen(true);
  }, []);

  const closeViewer = useCallback(() => {
    setViewerOpen(false);
  }, []);

  return (
    <SettingsProvider toast={toast}>
      <WorksProvider toast={toast}>
        <AdminProvider toast={toast}>
          <OrbBackground />
          <div className="g-dark" id="gDark" />
          <GrainOverlay />
          <SoundToggle />
          <Loader />
          <CustomCursor />
          <Nav />
          <Hero />
          <SeriesBar />
          <Gallery onOpenViewer={openViewer} />
          <Viewer
            open={viewerOpen}
            initialWorkId={viewerWorkId}
            onClose={closeViewer}
          />
          <About />
          <Contact />
          <Footer />
          <AdminPanel
            toast={toast}
            onEditWork={setEditWorkId}
          />
          <EditWorkModal
            workId={editWorkId}
            onClose={() => setEditWorkId(null)}
            toast={toast}
          />
          <Toast message={toastMsg} />
        </AdminProvider>
      </WorksProvider>
    </SettingsProvider>
  );
}
