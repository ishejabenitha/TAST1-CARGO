// pages/Register.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    UserName: "",
    Password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Account created");

    navigate("/furniture/Home");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md w-[350px]"
      >

        <h1 className="text-2xl font-bold text-center mb-6">
          Create Account
        </h1>

        <input
          type="text"
          name="UserName"
          placeholder="Username"
          value={form.UserName}
          onChange={handleChange}
          className="w-full border p-2 rounded mb-4"
        />

        <input
          type="password"
          name="Password"
          placeholder="Password"
          value={form.Password}
          onChange={handleChange}
          className="w-full border p-2 rounded mb-4"
        />

        <button className="w-full bg-green-600 text-white p-2 rounded">
          Register
        </button>

      </form>

    </div>
  );
}

export default Register;