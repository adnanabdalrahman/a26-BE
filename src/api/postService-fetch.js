const BASEURL = "http://localhost:3000/posts";

export const getPosts = async () => {
  const res = await fetch(BASEURL);
  if (!res.ok) throw new Error("Somting went Wrong");
  return res.json();
};

export const getPost = async (id) => {
  const res = await fetch(`${BASEURL}/${id}`);
  if (!res.ok) throw new Error("Somting went Wrong");
  return res.json();
};

export const updatePost = async (id, post) => {
  const res = await fetch(`${BASEURL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(post),
  });
  return res.json();
};

export const createPost = async (id, post) => {
  const res = await fetch(`${BASEURL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(post),
  });
  return res.json();
};

export const deletePost = async (id) => {
  const res = await fetch(`${BASEURL}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Somting went Wrong");
  return res.json();
};
