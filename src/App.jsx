import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AIAssistant from './pages/AIAssistant';
import Community from './pages/Community';
import Productivity from './pages/Productivity';
import Learning from './pages/Learning';
import Marketplace from './pages/Marketplace';
import Settings from './pages/Settings';
import Auth from './pages/Auth';
import Onboarding from './pages/Onboarding';
import { useSettingsStore } from './store';

function App() {
  const { theme } = useSettingsStore();

  return (
    <div data-theme={theme}>
      <Router>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="ai" element={<AIAssistant />} />
              <Route path="community" element={<Community />} />
              <Route path="productivity" element={<Productivity />} />
              <Route path="learning" element={<Learning />} />
              <Route path="marketplace" element={<Marketplace />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </AnimatePresence>
      </Router>
    </div>
  );
}

export default App;
