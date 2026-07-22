import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { register } from "../services/api.js";

const initialState = {
  name: "",
  email: "",
  phoneNumber: "",
  password: "",
};

function Register() {
  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phoneNumber.trim() ||
      !formData.password.trim()
    ) {
      toast.error("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);
      const response = await register(formData);

      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));
      toast.success(response.message || "Registered successfully.");
      navigate("/dashboard");
    } catch (error) {
      const message =
        error?.response?.data?.message || "Unable to register right now.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10 flex items-center justify-center">
      <section className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-6">
        <h1 className="text-2xl font-semibold text-gray-900">Register</h1>
        <p className="mt-2 text-sm text-gray-600">
          Create a new account with your details.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-gray-700">
            Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Rahul Sharma"
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-gray-400"
            />
          </label>

          <label className="block text-sm font-medium text-gray-700">
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="rahul.sharma@example.com"
              autoComplete="email"
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-gray-400"
            />
          </label>

          <label className="block text-sm font-medium text-gray-700">
            Phone Number
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="9876543210"
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-gray-400"
            />
          </label>

          <label className="block text-sm font-medium text-gray-700">
            Password
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="new-password"
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-gray-400"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded bg-gray-900 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Registering..." : "Register"}
          </button>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link className="text-gray-900 underline" to="/login">
              Login
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Register;
