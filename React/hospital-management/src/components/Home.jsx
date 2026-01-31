import React, { useState, useEffect } from "react";
import axios from "axios";
export default function Home() {
  const [doctors, setDoctors] = useState([]);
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
  return (
    <div className="container">
      <p className="fs-1">Doctors List</p>
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {doctors.map((i) => (
          <div className="col" key={i.id}>
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{i.specialization.toUpperCase()}</h5>
                <p className="card-text">Name: {i.name}</p>
                <p className="card-text">Salary: {i.salary}</p>
                <p className="card-text">Gender: {i.gender}</p>
                <p className="card-text">Age: {i.age}</p>
                <button
                  className="btn btn-outline-success"
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal"
                >
                  Book Appointment
                </button>
                <div
                  className="modal fade"
                  id="exampleModal"
                  tabIndex="-1"
                  aria-labelledby="exampleModalLabel"
                  aria-hidden="true"
                >
                  <div className="modal-dialog">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h1 className="modal-title fs-5" id="exampleModalLabel">
                          Book Doctor's Appointment
                        </h1>
                        <button
                          type="button"
                          className="btn-close"
                          data-bs-dismiss="modal"
                          aria-label="Close"
                        ></button>
                      </div>
                      <div className="modal-body">
                        <form>
                          <div className="mb-3">
                            <label htmlFor="date" className="col-form-label">
                              Date:
                            </label>
                            <input
                              type="date"
                              className="form-control"
                              id="date"
                              name="date"
                            />
                          </div>
                          <div className="mb-3">
                            <label htmlFor="time" className="col-form-label">
                              Time:
                            </label>
                            <input
                              type="time"
                              className="form-control"
                              name="time"
                              id="time"
                            />
                          </div>
                          <button type="button" className="btn btn-primary">
                            Book Appointment
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
