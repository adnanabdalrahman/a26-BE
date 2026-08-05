import "bootstrap/dist/css/bootstrap.min.css";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPost, updatePost } from "../api/postService";

const UpdatePost = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();

      formData.append("title", post.title);
      formData.append("short_content", post.short_content);
      formData.append("content", post.content);

      if (image) {
        formData.append("image", image);
      }

      await updatePost(id, formData);

      navigate("/admin/posts");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  const handleChange = (e) => {
    setPost({ ...post, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="container mt-5" style={{ maxWidth: "700px" }}>
        <div className="card shadow">
          <div className="card-body">
            <h2 className="card-title mb-4 text-center">Update Post</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  name="title"
                  className="form-control"
                  placeholder="Enter post title"
                  value={post.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Current Image</label>

                <div className="mb-2">
                  <img
                    src={`${import.meta.env.VITE_API_URL}/uploads/posts/${post.url}`}
                    alt={post.title}
                    className="img-thumbnail"
                    style={{ maxWidth: "250px" }}
                  />
                </div>

                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={handleImageChange}
                />

                {preview && (
                  <div className="mt-3">
                    <img
                      src={preview}
                      alt="Preview"
                      className="img-thumbnail"
                      style={{ maxWidth: "250px" }}
                    />
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Short Content</label>
                <input
                  name="short_content"
                  className="form-control"
                  placeholder="Enter Short Content"
                  value={post.short_content}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Content */}
              <div className="mb-3">
                <label className="form-label">Content</label>
                <textarea
                  name="content"
                  rows="5"
                  className="form-control"
                  placeholder="Write your post..."
                  value={post.content}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Buttons */}
              <div className="d-flex justify-content-between">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate(-1)}
                >
                  Cancel
                </button>

                <button type="submit" className="btn btn-success">
                  Edit Post
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default UpdatePost;
