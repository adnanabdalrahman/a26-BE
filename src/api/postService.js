const BASEURL = import.meta.env.VITE_API_URL + "/posts";

import axios from "axios";

export const getPosts = async () => {
  const res = await axios.get(BASEURL);
  return res.data;
};

export const getPost = async (id) => {
  const res = await axios.get(`${BASEURL}/${id}`);
  return res.data;
};

export const updatePost = async (id, post) => {
  const token = localStorage.getItem("token");
  const res = await axios.put(`${BASEURL}/${id}`, post, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });
  return res.data;
};

export const createPost = async (post) => {
  const token = localStorage.getItem("token");

  const res = await axios.post(`${BASEURL}`, post, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });
  return res.data;
};

export const deletePost = async (id) => {
  const token = localStorage.getItem("token");
  const res = await axios.delete(`${BASEURL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });
  return res.data;
};
