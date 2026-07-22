import { Link } from "react-router-dom";

function ForgotPassword() {
  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-4">Forgot Password</h3>

        <div className="mb-3">
          <label className="form-label">Email or Username</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Email or Username"
          />
        </div>

        <button className="btn btn-success w-100">
          Send Reset Link
        </button>

        <div className="text-center mt-3">
          <Link to="/login">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;