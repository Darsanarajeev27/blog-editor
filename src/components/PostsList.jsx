import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deletePost } from "../store/postsSlice";
import searchIcon from "../assets/search.svg";
import '../styles/postsList.css';

export default function PostsList({ onNewPost, onEditPost }) {
  const posts = useSelector((state) => state.posts.posts);
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");

  const filteredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="posts-container">
      <header className="posts-header">
        <div className="header-content">
          <h1>Posts</h1>
          <div className="search-bar">
            <img src={searchIcon} alt="Search" className="search-icon" />
            <input
              className="search-input"
              placeholder="Search Posts"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <button className="new-post-btn" onClick={onNewPost}>
          New Post
        </button>
      </header>

      <ul className="posts-list">
        {filteredPosts.map((post) => (
          <li key={post.id} className="post-item">
            <div className="post-content">
              <h2>{post.title || "Untitled"}</h2>
              <p>{post.content.replace(/<[^>]+>/g, "").slice(0, 100)}...</p>
            </div>
            <div className="post-actions">
              <button onClick={() => onEditPost(post.id)}>✏ Edit</button>
              <button onClick={() => dispatch(deletePost(post.id))}>
                🗑 Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
