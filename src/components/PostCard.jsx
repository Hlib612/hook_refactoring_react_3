import { getUserNameById } from "../utils/postHelpers.js";
import { useState, useEffect } from "react";

export default function PostCard({post, users}) {
  const [userName, setUserName] = useState("");
   useEffect(() => {
    setUserName(getUserNameById(users, post.userId));
  }, [users, post.userId]);

  return (
    <li className="post-card">
      <div className="post-card__meta">
        <span>Post #{post.id}</span>
        <span>{userName}</span>
      </div>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
    </li>
  );
}
