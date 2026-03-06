import React, { useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

function VerifyOTPModal({ refresh }) {

  const [data, setData] = useState({
    auth_id: "",
    otp_code: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const verifyOTP = async () => {
    try {
      await API.post("/verify-otp", data);
      toast.success("OTP Verified");
      refresh();
    } catch {
      toast.error("Verification Failed");
    }
  };

  return (
    <div className="card p-3 mt-3">
      <h5>Verify OTP</h5>
      <input className="form-control mb-2" name="auth_id" placeholder="Auth ID" onChange={handleChange}/>
      <input className="form-control mb-2" name="otp_code" placeholder="OTP Code" onChange={handleChange}/>
      <button className="btn btn-success" onClick={verifyOTP}>
        Verify OTP
      </button>
    </div>
  );
}

export default VerifyOTPModal;
