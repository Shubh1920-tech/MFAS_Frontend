import React from "react";
import API from "../services/api";
import { toast } from "react-toastify";

function LogsTable({ logs, refresh }) {

  const deleteRecord = async (id) => {
    await API.delete(`/delete/${id}`);
    toast.success("Record Deleted");
    refresh();
  };

  const getRemainingTime = (expiresAt) => {
    const now = new Date();
    const expiry = new Date(expiresAt);
    const diff = expiry - now;

    if (diff <= 0) return "Expired";

    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    return `${minutes}m ${seconds}s`;
  };

  return (
    <table className="table table-bordered mt-3">
      <thead>
        <tr>
          <th>ID</th>
          <th>Username</th>
          <th>Email</th>
          <th>Method</th>
          <th>Status</th>
          <th>Time Remaining</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {logs.map((log) => (
          <tr key={log.auth_id}>
            <td>{log.auth_id}</td>
            <td>{log.username}</td>
            <td>{log.email}</td>
            <td>{log.auth_method}</td>
            <td>{log.verification_status}</td>
            <td>{getRemainingTime(log.otp_expires_at)}</td>
            <td>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteRecord(log.auth_id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default LogsTable;
