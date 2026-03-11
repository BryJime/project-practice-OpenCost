
const SearchBar = (props) => {

    return (
        <>
            <div className="search-container">
                <input type="text" className="search-input" placeholder='Search for a scan or zip code (e.g., “CT Abdomen”)' value={props.input} onChange={props.setInput}
                />
                <button className="search-button" type="button" onClick={props.data} >
                    Search
                </button>
            </div>
        </>
    );
}

export default SearchBar;   