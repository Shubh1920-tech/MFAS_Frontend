import React, { useEffect, useState } from "react";
import API from "./services/api";
import { ToastContainer, toast } from "react-toastify";
import LogsTable from "./components/LogsTable";
import GenerateOTPModal from "./components/GenerateOTPModal";
import VerifyOTPModal from "./components/VerifyOTPModal";

function App() {
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    try {
      const res = await API.get("/logs");
      setLogs(res.data);
    } catch (err) {
      toast.error("Failed to fetch logs");
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center">Multi-Factor Authentication System</h2>

      <GenerateOTPModal refresh={fetchLogs} />
      <LogsTable logs={logs} refresh={fetchLogs} />
      <VerifyOTPModal refresh={fetchLogs} />

      <ToastContainer />
    </div>
  );
}

export default App;
