import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();
  const [loginFormData, setLoginFormData] = useState({
    email: "",
    password: "",
  });
  function handleChange(e) {
    setLoginFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }
  function handleLogin(e) {
    e.preventDefault();
    axios
      .post("https://doc-back.onrender.com/login", loginFormData)
      .then((res) => {
        console.log(res);
        if (res.status === 200) {
          alert("Logged in Successfully");
          localStorage.setItem("user", res.data.patient.email);
          navigate("/");
        }
      })
      .catch((err) => {
        if (err.status === 401) {
          console.log("error from login post", err);
          navigate("/register");
        }
      });
  }
  return (
    <div className="container d-flex justify-content-center align-items-start mt-5 mb-5">
      <div className="row w-100 justify-content-center">
        <div className="col-11 col-sm-9 col-md-8 col-lg-7 col-xl-5">
          <div className="card border border-secondary-subtle shadow-lg rounded-4 p-4 p-md-5">
            <h3 className="text-center mb-4 text-primary fw-bold">Login</h3>

            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label
                  htmlFor="exampleInputEmail1"
                  className="form-label fw-semibold"
                >
                  Email address
                </label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  onChange={handleChange}
                  id="exampleInputEmail1"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="exampleInputPassword1"
                  className="form-label fw-semibold"
                >
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  onChange={handleChange}
                  id="exampleInputPassword1"
                  placeholder="Enter your password"
                />
              </div>

              <div className="d-flex justify-content-center">
                <button
                  type="submit"
                  className="btn btn-sm btn-primary px-4 fw-semibold"
                >
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
