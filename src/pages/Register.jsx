import { useState } from "react";
import { registerUser } from "../api/auth";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await registerUser(user);
    if (res.status === 201) {
      navigate("/login");
    }
  };

  return (
    <div className="container d-flex justify-content-center ">
      <div
        className="card shadow p-4"
        style={{ maxWidth: "450px", width: "100%" }}
      >
        <h2 className="text-center mb-4">Register</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label
              htmlFor="first_name"
              className="form-label d-block text-start"
            >
              First Name
            </label>
            <input
              type="text"
              id="first_name"
              name="first_name"
              className="form-control"
              placeholder="Enter your first name"
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label
              htmlFor="last_name"
              className="form-label d-block text-start"
            >
              Last Name
            </label>
            <input
              type="text"
              id="last_name"
              name="last_name"
              className="form-control"
              placeholder="Enter your last name"
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label d-block text-start">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              onChange={handleChange}
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="form-label d-block text-start">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-control"
              placeholder="Enter your password"
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            style={{
              backgroundColor: "purple",
              borderColor: "purple",
            }}
            className="btn btn-primary w-100"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
