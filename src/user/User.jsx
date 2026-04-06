import { useState } from "react";

const User = ({ user }) => {
  const [isHidden, setIsHidden] = useState(true);
  const handleClick = () => {
    setIsHidden(!isHidden);
  };
  return (
    <div>
      <h2>{user.name}</h2>
      <button onClick={handleClick}>{isHidden ? "더보기" : "접기"}</button>
      {!isHidden && (
        <div style={userStyle}>
          <img
            src={`https://robohash.org/${user.id}?set=set2`}
            alt={user.name}
          />
          <p>{user.email}</p>
          <p>{user.phone}</p>
          <p>{user.website}</p>
          <p>{user.company.name}</p>
          <p>{user.company.catchPhrase}</p>
          <p>{user.company.bs}</p>
        </div>
      )}
    </div>
  );
};

const userStyle = {
  backgroundColor: "red",
  color: "white",
  padding: "10px",
  borderRadius: "5px",
  border: "1px solid black",
  margin: "10px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

export default User;
