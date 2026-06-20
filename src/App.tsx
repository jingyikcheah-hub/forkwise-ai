
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import LandingPage from './pages/LandingPage';
import IntakePage from './pages/IntakePage';
import DecisionModelPage from './pages/DecisionModelPage';
import DashboardPage from './pages/DashboardPage';
import TradeoffsPage from './pages/TradeoffsPage';
import ArchitecturePage from './pages/ArchitecturePage';
import StoryPage from './pages/StoryPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="intake" element={<IntakePage />} />
          <Route path="decision-model" element={<DecisionModelPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="tradeoffs" element={<TradeoffsPage />} />
          <Route path="architecture" element={<ArchitecturePage />} />
          <Route path="story" element={<StoryPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
