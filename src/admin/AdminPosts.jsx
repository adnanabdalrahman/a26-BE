import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../assets/styles/posts.css";
import { deletePost, getPosts } from "../api/postService";
const Posts = () => {
  const [posts, setPosts] = useState([]);

  const handleDelete = async (id) => {
    try {
      deletePost(id);
      setPosts((prev) => prev.filter((post) => post.id != id));
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    try {
      const fetchPosts = async () => {
        const data = await getPosts();
        setPosts(data);
      };
      fetchPosts();
    } catch (error) {
      console.log(error.message);
    }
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
              <Link to={`${post.id}/edit`} className="read-more">
                Edit
              </Link>
              <button
                onClick={() => handleDelete(post.id)}
                className="delete-btn"
              >
                DELETE
              </button>
            </div>
          </div>
        ))}
      </section>
    </>
  );
};

export default Posts;
