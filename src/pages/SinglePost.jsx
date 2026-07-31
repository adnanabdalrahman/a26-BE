import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../assets/styles/postdetails.css";
import { getPost } from "../api/postService";

const SinglePost = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await getPost(id);
        setPost(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchPost();
  }, [id]);

  if (!post) return <h1>Post not found.</h1>;

  return (
    <section className="single-post">
      <img src={post.url} alt={post.title} />
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </section>
  );
};

export default SinglePost;
