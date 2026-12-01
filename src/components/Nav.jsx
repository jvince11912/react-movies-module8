import React, {useEffect, useState} from "react"
import axios from 'axios'
import {useNavigate, useLocation, Link } from "react-router-dom";
import logo from "../assets/fes-logo.png";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY

const Nav = ({setSearchData, setLoading}) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchTerm, setSearchTerm] = useState("");

    async function handleSubmit(formData) {
        const query = formData.get("searchInput");
        setSearchTerm(query)
        fetchMovies(query)
        if (location.pathname !== "/") {
            navigate("/");
        }
    }
     
    async function fetchMovies(query) {
        setLoading(true);
       
        const {data} = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
        
        setSearchData({
            results: data.Search || [], //set to empty [] in case no movies returned
            query: query,
        });
        
        //set half a sec to show skeleton loading
        setTimeout(()=>{      
            setLoading(false);
        }, 500);         
    }

    //fetch movies on component mount or load
    useEffect(()=> { 
        fetchMovies("Avengers") 
    },[]);

    return (
       <nav className="nav">
            <div className="logo">
                <Link to="/" className="logo">
                    <img
                    src={logo}
                    alt=""
                    className="logo__img"
                    width="50px"
                    />
                    <div className="logo__title"><span>Simplified</span> Flix</div>
                </Link>
            </div>
            <form action={handleSubmit} className="search-form" id="searchForm" name ="searchForm">
                <div className="search-form__group">
                    <input                        
                        className="search-form__input"
                        type="text"
                        id="searchInput" name="searchInput"
                        placeholder="Search movies..."
                        required
                    />
                    {/* // no need for button with an onClick because it's part of a form with a type="submit" below   */}
                    <button className="search-form__button" type="submit" aria-label="Search">
                        <svg
                            className="search-form__icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            >
                            <circle cx="11" cy="11" r="7"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                    </button>
                </div>
            </form>
        </nav> 
  )
};

export default Nav;
