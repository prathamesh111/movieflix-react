function Search({ searchTerm, setSearchTerm }) {

    return (
        <div className="search">
          <div>
            <img src="./assets/search-icon.png" alt="Search Icon" />
            <input type="text" placeholder="Search for movies..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
        </div>
    );
}

export default Search;