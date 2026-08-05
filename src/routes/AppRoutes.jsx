import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Contact from "../pages/Contact";
import About from "../pages/About";
import MainLayout from "../layouts/MainLayout";
import Posts from "../pages/Posts";
import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../admin/Dashboard";
import AdminPosts from "../admin/AdminPosts";
import SinglePost from "../pages/SinglePost";
import CreatePost from "../admin/createPost";
import UpdatePost from "../admin/UpdatePost";
import Register from "../pages/Register";
import Login from "../pages/Login";
import ProtectedRoute from "./ProtectedRoute";
import RegiteredUser from "../pages/RegisterdUser";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<SinglePost />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registereduser" element={<RegiteredUser />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="posts">
            <Route index element={<AdminPosts />} />
            <Route path=":id/edit" element={<UpdatePost />} />
            <Route path="new" element={<CreatePost />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
