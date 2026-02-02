import { useState } from "react";
import { useNavigate } from "react-router-dom";


const SearchBar = () => {

    const navigate = useNavigate();

    const searchFunction = () => {
        // Implement search functionality here
        navigate('/search');
    }


    return (
        <>
            <div className="search-container">
                <div className="search-box">
                    <input
                        type="text"
                        className="search-input"
                        placeholder='Search for a scan or symptom (e.g., “CT Abdomen”)'
                    />
                    <button className="search-button" type="button" onClick={searchFunction}>
                        Search
                    </button>
                </div>
            </div>
        </>
    );
}

export default SearchBar;   