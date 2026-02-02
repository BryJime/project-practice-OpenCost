import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import HomePage from './Components/HomePage.jsx';
import SearchPage from './Components/SearchPage.jsx';
import SearchDetails from './Components/SearchDetails.jsx';

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/search/details" element={<SearchDetails />} />
        </Routes>
      </Router>
    </>
  )
}

export default App;
