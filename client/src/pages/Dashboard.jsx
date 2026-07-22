import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
  createEmployee,
  deleteEmployee,
  getEmployees,
  updateEmployee,
} from "../services/api.js";

const departments = ["HR", "IT", "Finance", "Sales"];

const initialFormState = {
  name: "",
  email: "",
  phoneNumber: "",
  department: "HR",
};

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState(initialFormState);
  const [editingId, setEditingId] = useState(null);

  const loadEmployees = async () => {
    try {
      const { employees: list = [] } = await getEmployees();
      setEmployees(list);
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Unable to load employees.",
      );
    }
  };

  useEffect(() => {
    (async () => {
      await loadEmployees();
      setLoading(false);
    })();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phoneNumber.trim()
    ) {
      toast.error("Please fill all employee fields.");
      return;
    }

    try {
      setSaving(true);

      if (editingId) {
        await updateEmployee(editingId, formData);
        toast.success("Employee updated.");
      } else {
        await createEmployee(formData);
        toast.success("Employee added.");
      }

      resetForm();
      await loadEmployees();
    } catch (error) {
      const message =
        error?.response?.data?.message || "Unable to save employee.";
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (employee) => {
    setEditingId(employee._id);
    setFormData({
      name: employee.name || "",
      email: employee.email || "",
      phoneNumber: employee.phoneNumber?.toString() || "",
      department: employee.department || "HR",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this employee?");
    if (!confirmed) {
      return;
    }

    try {
      await deleteEmployee(id);
      toast.success("Employee deleted.");
      await loadEmployees();
    } catch (error) {
      const message =
        error?.response?.data?.message || "Unable to delete employee.";
      toast.error(message);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <header className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Employee Dashboard
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Logged in as {user?.name || "User"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded border border-gray-300 px-4 py-2 text-sm text-gray-900"
            >
              Logout
            </button>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Total employees: {employees.length}
          </div>
        </header>

        <section className="rounded-lg border border-gray-200 bg-white p-4">
          <h2 className="text-lg font-medium text-gray-900">
            {editingId ? "Edit Employee" : "Add Employee"}
          </h2>

          <form
            className="mt-4 grid gap-4 sm:grid-cols-2"
            onSubmit={handleSubmit}
          >
            <label className="block text-sm font-medium text-gray-700">
              Name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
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
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-gray-400"
              />
            </label>

            <label className="block text-sm font-medium text-gray-700">
              Department
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-gray-400"
              >
                {departments.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex gap-3 sm:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded bg-gray-900 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-70"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Employee"
                    : "Add Employee"}
              </button>

              {editingId ? (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded border border-gray-300 px-4 py-2 text-gray-900"
                >
                  Cancel
                </button>
              ) : null}
            </div>
          </form>
        </section>

        <section className="rounded-lg border border-gray-200 bg-white p-4">
          <h2 className="text-lg font-medium text-gray-900">Employees</h2>

          {loading ? (
            <p className="mt-4 text-sm text-gray-600">Loading employees...</p>
          ) : employees.length === 0 ? (
            <p className="mt-4 text-sm text-gray-600">No employees found.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-600">
                    <th className="py-3 pr-4 font-medium">Name</th>
                    <th className="py-3 pr-4 font-medium">Email</th>
                    <th className="py-3 pr-4 font-medium">Phone</th>
                    <th className="py-3 pr-4 font-medium">Department</th>
                    <th className="py-3 pr-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee._id} className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-gray-900">
                        {employee.name}
                      </td>
                      <td className="py-3 pr-4 text-gray-700">
                        {employee.email}
                      </td>
                      <td className="py-3 pr-4 text-gray-700">
                        {employee.phoneNumber}
                      </td>
                      <td className="py-3 pr-4 text-gray-700">
                        {employee.department}
                      </td>
                      <td className="py-3 pr-4">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(employee)}
                            className="rounded border border-gray-300 px-3 py-1.5 text-gray-900"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(employee._id)}
                            className="rounded border border-gray-300 px-3 py-1.5 text-gray-900"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Dashboard;
