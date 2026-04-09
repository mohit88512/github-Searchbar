import React, { useEffect, useState } from "react";
import Searchbar from "./Searchbar";
import Userlist from "./Userlist";

const Home = () => {
  const [user, setUser] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const usersPerPage = 10;

  const startIndex = (page - 1) * usersPerPage;
  const endIndex = startIndex + usersPerPage;

  const currentUsers = user.slice(startIndex, endIndex);

  return (
    <div>
      <Searchbar
        setUser={setUser}
        setLoading={setLoading}
        setSearched={setSearched}
      />

      {searched && loading && <h2 className="loading">loading...⌛</h2>}

      {searched && !loading && user.length == 0 && (
        <p className="nothing">User not found 👤</p>
      )}

      <div className="userlist-div">
        {currentUsers.map((user) => (
          <Userlist
            key={user.id}
            user={user}
          />
        ))}
      </div>

      {searched && (
        <div className="btn-div">
          <button
            className="pagi-btn"
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
          >
            Prev
          </button>

          <button className="pagi-btn" onClick={() => setPage((p) => p + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
