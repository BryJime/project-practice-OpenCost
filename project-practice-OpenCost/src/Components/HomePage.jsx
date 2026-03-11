import NavBar from './NavBar.jsx';
import SearchBar from './SearchBar.jsx';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import MockDataHospitalX from '../MockData/MockDataHospitalX.json';

const HomePage = ({ onToggleDarkMode, isDarkMode }) => {

  const [ input, setInput ] = useState("");
  const [ validInput, setValidInput ] = useState(null);
  const navigate = useNavigate();

  console.log("Mock Data: ", MockDataHospitalX);



  const searchForProcedures = (e) => {
    e.preventDefault();

    const search = input.toLowerCase().trim();

    const results = MockDataHospitalX.filter(procedure => { 
        const procedureName = procedure.description.toLowerCase().split(', ');

        return procedureName.some(word => word.includes(search));
    } )

    if (!results.length) {
      setValidInput(false);
    } else {
      setValidInput(true);
      navigate('/search', { state: { results } });
    }

    console.log("Search Results: ", results);

  }

  return (

    <div className="home-wrapper">

      <NavBar onToggleDarkMode={onToggleDarkMode} isDarkMode={isDarkMode} />

      <section className="hero-section">
        <div className="hero-image-wrapper">
          <img
            src="src/Images/FindAGoodCostAnimation.png"
            alt="Doctor Consultation"
            className="hero-image"
          />
        </div>

        <div className="hero-content">
          <h2 className="hero-heading">Find Affordable Imaging Centers</h2>
          <p className="hero-description">
            Easily compare cash prices for X-rays, CT scans, MRIs, and ultrasounds at facilities near you.
          </p>

          <SearchBar input={input} setInput={(event) => setInput(event.target.value)} onClick={searchForProcedures}/>

        </div>
      </section>

      <div className="scan-buttons">
        {['X-Ray', 'CT Scan', 'MRI', 'Ultrasound'].map((scan, i) => (
          <button key={i} className="scan-button">
            <span>📷</span> {scan}
          </button>
        ))}
      </div>

      <div className="browse-link">
        <a href="#" className="browse-link-text">Browse common exams →</a>
      </div>

      <div className="info-section">
        <div className="info-box">
          <h3 className="info-title">📘 Browse common exams</h3>
          <ol className="info-list">
            <li data-step="1">
              <strong>Search for a scan</strong><br />
              Enter your scan type and location to see prices for uninsured patients.
            </li>
            <li data-step="2">
              <strong>Compare facilities</strong><br />
              See cash prices from different imaging centers near you.
            </li>
          </ol>
        </div>

        <div className="info-box right">
          <h3 className="info-title">How It Works</h3>
          <ol className="info-list">
            <li data-step="1"><strong>Search for a scan</strong> – Enter your scan type and location to see prices.</li>
            <li data-step="2"><strong>Compare facilities</strong> – See cash prices from nearby centers.</li>
            <li data-step="3"><strong>Save on medical bills</strong> – Choose the best option, no insurance needed.</li>
          </ol>
        </div>
      </div>
    </div>

  );
};

export default HomePage;
