import React, { useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

function GenerateOTPModal({ refresh }) {

  const [form, setForm] = useState({
    user_id: "",
    username: "",
    email: "",
    phone_number: "",
    auth_method: "Email OTP"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generateOTP = async () => {
    try {
      await API.post("/generate-otp", form);
      toast.success("OTP Generated Successfully");
      refresh();
    } catch {
      toast.error("Failed to Generate OTP");
    }
  };

  return (
    <div className="card p-3 mt-3">
      <h5>Generate OTP</h5>
      <input className="form-control mb-2" name="user_id" placeholder="User ID" onChange={handleChange}/>
      <input className="form-control mb-2" name="username" placeholder="Username" onChange={handleChange}/>
      <input className="form-control mb-2" name="email" placeholder="Email" onChange={handleChange}/>
      <input className="form-control mb-2" name="phone_number" placeholder="Phone Number" onChange={handleChange}/>
      <select className="form-control mb-2" name="auth_method" onChange={handleChange}>
        <option>Email OTP</option>
        <option>SMS OTP</option>
        <option>Authenticator App</option>
        <option>Security Key</option>
      </select>
      <button className="btn btn-primary" onClick={generateOTP}>
        Generate OTP
      </button>
    </div>
  );
}

export default GenerateOTPModal;
