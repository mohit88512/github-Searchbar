import axios from "axios";
import React, { useState, useEffect } from "react";

const Searchbar = ({ setUser, setLoading, setSearched }) => {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!query) {
        setUser([]);
        setSearched(false);
        return;
      }

      setLoading(true);
      setSearched(true);

      axios
        .get(`https://api.github.com/search/users?q=${query}`)
        .then((res) => {
          setUser(res.data.items);
          setLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="search-page">
      <h1 className="title">GitHub Explorer 🚀</h1>
      <p className="subtitle">
        Search developers and explore their repositories
      </p>

      <div className="searchbar-div">
        <div className="search-wrapper">
          <input
            className="search-bar"
            onChange={(e) => setQuery(e.target.value)}
            value={query}
            type="text"
            placeholder="Search GitHub user..."
          />
        </div>
      </div>

      <p className="footer">Made with ❤️ by Mohit</p>
    </div>
  );
};

export default Searchbar;
