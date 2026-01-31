import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
export default function Register() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    weight: "",
    age: 0,
    gender: "",
    disease: "",
    email: "",
    password: "",
    doctor: {},
  });
  useEffect(() => {
    axios
      .get("https://doc-back.onrender.com/doctors")
      .then((res) => {
        //   console.log(res);
        setDoctors(res.data);
      })
      .catch((err) => {
        console.log("error occurred while fetching doctors data", err);
      });
  }, []);
  function handleChange(e) {
    // console.log(e);
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }
  function handleDoctorChange(e) {
    // console.log(e.target.value);
    const selectedId = Number(e.target.value);
    const selectedDoctor = doctors.find((i) => i.id === selectedId);
    console.log(selectedDoctor);
    setFormData((prev) => ({
      ...prev,
      doctor: {
        id: selectedId,
        name: selectedDoctor.name,
        specialization: selectedDoctor.specialization,
      },
    }));
  }
  function handleRegister(e) {
    e.preventDefault();
    // console.log(formData);
    axios
      .post("https://doc-back.onrender.com/patients", formData)
      .then((res) => {
        console.log(res.data);
        alert("User added successfully");
        navigate("/login");
      })
      .catch((err) => {
        console.log("error from register post", err);
        alert("Unable to register");
        navigate("/");
      });
  }
  return (
    <div className="container d-flex justify-content-center align-items-start mt-5 mb-5">
      <div className="row w-100 justify-content-center">
        <div className="col-11 col-sm-9 col-md-8 col-lg-7 col-xl-5">
          <div className="card border border-secondary-subtle shadow-lg rounded-4 p-4 p-md-5">
            <h3 className="text-center mb-4 text-primary fw-bold">
              Registration Form
            </h3>

            <form onSubmit={handleRegister}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-semibold">
                  Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  id="name"
                  placeholder="Enter your name"
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold">
                  Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  id="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="password" className="form-label fw-semibold">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  id="password"
                  placeholder="Enter your password"
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="weight" className="form-label fw-semibold">
                  Weight
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="weight"
                  id="weight"
                  placeholder="Enter your weight"
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="age" className="form-label fw-semibold">
                  Age
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="age"
                  id="age"
                  placeholder="Enter your age"
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="gender" className="form-label fw-semibold">
                  Gender
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="gender"
                  id="gender"
                  placeholder="Enter your gender"
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="disease" className="form-label fw-semibold">
                  Disease
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="disease"
                  id="disease"
                  placeholder="Enter your disease"
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="doctorName" className="form-label fw-semibold">
                  Doctor
                </label>
                <select
                  name="doctorName"
                  id="doctorName"
                  className="form-control"
                  onChange={handleDoctorChange}
                >
                  <option value="">Select Doctor</option>
                  {doctors.map((i) => (
                    <option value={i.id} key={i.id}>
                      {i.name} - {i.specialization}
                    </option>
                  ))}
                </select>
              </div>
              <div className="d-flex justify-content-center">
                <button
                  type="submit"
                  className="btn btn-sm btn-primary px-4 fw-semibold"
                >
                  Register
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
