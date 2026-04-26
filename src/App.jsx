import { useEffect, useState } from "react";
import { useDebounce } from "react-use";
import Search from "./components/search";
import Spinner from "./components/spinner";
import MovieCard from "./components/movieCard";
import hero from "./assets/hero.png";

  const API_BASE_URL = "https://api.themoviedb.org/3";
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
  const API_OPTIONS = {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
  };

function App() {

  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [moviesList, setMovies] = useState([]);
  const [isLoading, setIsloading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 1000, [searchTerm]);


  const fetchMovies = async (query = '') => {
    setIsloading(true);
    try{
      const endpoint = 
      query ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}` 
      :`${API_BASE_URL}/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc`;
      const response = await fetch(endpoint, API_OPTIONS);
      const data = await response.json();

      if(!response.ok) {
       throw new Error(data.status_message || "Failed to fetch movies");
      }

      if(data.response === false) {
        setErrorMessage(data.status_message || "No movies found");
        setMovies([]);
        return;
      }

      // setting movies data
      setIsloading(false)
      setMovies(data.results);
      console.log(data.results);
    } catch (error) {
      setErrorMessage("Failed to fetch movies. Please try again later.");
    }finally{
      setIsloading(false);
    }
  }

  useEffect(() => { 
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  return (  
    <div className="pattern">
      <div className="wrapper" />
      <header>
        <img src={hero} alt="Logo" />
        <h1>Find <span className="text-gradient">Movies</span> you wil enjoy without hassle</h1>
      </header>
      Hello world!
      <div/>
      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <section className="all-movies">
        <h2>All movies</h2>
        {isLoading ? (<Spinner /> ) : errorMessage ? (<p className="text-red-500">{errorMessage}</p>) : ((
          <ul>
            {moviesList.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </ul>
        )
       ) }
        
      </section>
    </div>
  );
}

export default App;