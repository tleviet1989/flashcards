import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import StudyCategorySelection from './pages/StudyCategorySelection';
import QuizCategorySelection from './pages/QuizCategorySelection';
import StatsPage from './pages/StatsPage';
import StudyPage from './pages/StudyPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/study" element={<StudyCategorySelection />} />
        <Route path="/quiz" element={<QuizCategorySelection />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/study/:category" element={<StudyPage />} />      </Routes>
    </Router>
  );
}

export default App;
