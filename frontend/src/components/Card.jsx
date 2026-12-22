import { useState } from "react";

function Card({ description, initialLikes = 0 }) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLikes(liked ? likes - 1 : likes + 1);
    setLiked(!liked);
  };

  return (
    <div>
      <p>{description}</p>
      <button type="button" onClick={handleLike}>
        {liked ? "Liked" : "Like"} ({likes})
      </button>
    </div>
  );
}

export default Card;
