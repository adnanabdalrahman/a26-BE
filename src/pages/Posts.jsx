import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../assets/styles/posts.css";

const Posts = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const getPosts = async () => {
      const res = await fetch("http://localhost:3000/posts");
      if (!res.ok) throw new Error("Somting went Wrong");
      const data = await res.json();
      setPosts(data);
    };
    getPosts();
  }, []);

  return (
    <>
      <section className="posts">
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <img
              src={`${import.meta.env.VITE_API_URL}/uploads/posts/${post.url}`}
              alt={post.title}
            />
            <div className="post-content">
              <h3>{post.title}</h3>
              <p>{post.short_content}</p>
              <Link to={`/posts/${post.id}`} className="read-more">
                Read More
              </Link>
            </div>
          </div>
        ))}
      </section>
    </>
  );
};

export default Posts;
