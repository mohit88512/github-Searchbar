import React from "react";
import { useNavigate } from "react-router-dom";

const Userlist = ({ user }) => {
  const navigate = useNavigate();

  return (
    <div className="user-card" onClick={() => navigate(`/repo/${user.login}`)}>
      <img src={user.avatar_url} alt="avatar" />
      <p>{user.login}</p>
    </div>
  );
};

export default Userlist;
