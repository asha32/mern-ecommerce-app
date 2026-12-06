
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import axiosInstance from "../api/axiosInstance";
import { logout, loginSuccess } from "../redux/slices/authSlice";

function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, token } = useSelector((state) => state.auth);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    role: "",
  });

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [deletePassword, setDeletePassword] = useState("");

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axiosInstance.get("/auth/profile");

        setProfile({
          name: response.data.name || "",
          email: response.data.email || "",
          role: response.data.role || "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load profile"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (newPassword && !currentPassword) {
      setError("Enter your current password to change password.");
      return;
    }

    try {
      const updateData = {
        name: profile.name,
        email: profile.email,
      };

      if (newPassword) {
        updateData.currentPassword = currentPassword;
        updateData.password = newPassword;
      }

      const response = await axiosInstance.put(
        "/auth/profile",
        updateData
      );

      const updatedUser = response.data.user;

      setProfile({
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      });

      dispatch(
        loginSuccess({
          user: updatedUser,
          token,
        })
      );

      setCurrentPassword("");
      setNewPassword("");

      setMessage("Profile updated successfully!");

    } catch (err) {
      setError(
        err.response?.data?.message || "Profile update failed"
      );
    }
  };

  const handleDelete = async () => {
    setError("");
    setMessage("");

    if (!deletePassword) {
      setError("Please enter your current password.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete your account?"
    );

    if (!confirmed) return;

    try {
      await axiosInstance.delete("/auth/profile", {
        data: {
          currentPassword: deletePassword,
        },
      });

      dispatch(logout());
      navigate("/register");

    } catch (err) {
      setError(
        err.response?.data?.message || "Account deletion failed"
      );
    }
  };

  if (loading) {
    return (
      <div className="container text-center mt-5">
        <h4>Loading Profile...</h4>
      </div>
    );
  }

  return (
    <div className="container py-5" style={{ maxWidth: "650px" }}>
      <div className="card shadow-lg border-0">
        <div className="card-header bg-dark text-white text-center py-4">
          <h2 className="mb-1">My Profile</h2>
          <p className="mb-0">Manage your account details</p>
        </div>

        <div className="card-body p-4">

          {message && (
            <div className="alert alert-success">
              {message}
            </div>
          )}

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          <form onSubmit={handleUpdate}>
            <div className="mb-3">
              <label className="form-label fw-bold">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={profile.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={profile.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">
                Account Role
              </label>
              <input
                type="text"
                className="form-control"
                value={profile.role}
                disabled
              />
            </div>

            <hr />

            <h5 className="mb-3">Change Password</h5>

            <div className="mb-3">
              <label className="form-label">
                Current Password
              </label>
              <input
                type="password"
                className="form-control"
                value={currentPassword}
                onChange={(e) =>
                  setCurrentPassword(e.target.value)
                }
                placeholder="Enter current password"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                New Password
              </label>
              <input
                type="password"
                className="form-control"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
                placeholder="Enter new password"
                minLength={6}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 mt-2"
            >
              Update Profile
            </button>
          </form>

          <hr className="my-4" />

          <div className="border border-danger rounded p-3">
            <h5 className="text-danger">
              Delete Account
            </h5>

            <p className="text-muted small">
              This action permanently deletes your account.
              Enter your current password to confirm.
            </p>

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Enter current password"
              value={deletePassword}
              onChange={(e) =>
                setDeletePassword(e.target.value)
              }
            />

            <button
              type="button"
              className="btn btn-danger w-100"
              onClick={handleDelete}
            >
              Delete My Account
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Profile;
