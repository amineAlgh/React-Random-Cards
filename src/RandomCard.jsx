import profile from "./assets/profile.jpeg";
import like from "./assets/like.png";
import dislike from "./assets/dislike2.png";
import { useEffect, useState } from "react";
import commentEmo from "./assets/comment.png";

function Card({ name, job }) {
  const [emojie, setEmojie] = useState(like);
  const likeBtn = () => {
    if (emojie == like ? setEmojie(dislike) : setEmojie(like));
  };
  const [comment, setComment] = useState(false);
  useEffect(() => {}, [emojie]);

  const comentBtn = () => {
    setComment(!comment);
  };

  return (
    <div className="card">
      <img className="card-image" src={profile} alt="profil picture"></img>
      <h1 className="card-title">{name}</h1>
      <p className="card-para">{job}</p>
      <img className="card-like" src={emojie} alt="like" onClick={likeBtn} />
      <img
        src={commentEmo}
        onClick={comentBtn}
        style={{ width: "50px", height: "50px" }}
      />
      {comment && <input type="text" placeholder="Ecrivez Votre commentaire" />}
    </div>
  );
}

function MyCard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );

        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    }

    fetchUsers();
  }, []);
  return (
    <div>
      {users.map((user) => (
        <Card key={user.id} name={user.name} job={user.id}/>
      ))}
    </div>
  );
}

export default MyCard;
