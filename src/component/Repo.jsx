import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Repo = () => {
  const [repo, setRepo] = useState([]);
  const [id, setId] = useState("");
  const { username } = useParams();
  console.log(repo);

  useEffect(() => {
    getRepo();
  }, [username]);

  async function getRepo() {
    try {
      let res = await axios.get(
        `https://api.github.com/users/${username}/repos`,
      );
      setRepo(res.data);
    } catch (err) {
      console.log(err);
    }
  }
  return (
    <div>
      {repo.length > 0 &&
        repo.map((item) => (
          <div className="repo-data" onClick={() => setId(item.id)}>
            <h3>{item.name}</h3>
            <p>⭐ {item.stargazers_count}</p>
            <p>🍴 {item.forks_count}</p>
            <p>{item.description}</p>

            {item.id == id && (
              <div>
                <a href={item.html_url} target="_blank">
                  🔗 View Repo
                </a>
                <p>📖 Language : {item.language}</p>
              </div>
            )}
          </div>
        ))}
    </div>
  );
};

export default Repo;
