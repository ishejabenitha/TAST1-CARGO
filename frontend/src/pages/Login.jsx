// pages/Login.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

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

    if (!form.UserName || !form.Password) {
      alert("Fill all fields");
      return;
    }

    navigate("/furniture");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md w-[350px]"
      >

        <h1 className="text-2xl font-bold text-center mb-6">
          Manager Login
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

        <button className="w-full bg-blue-600 text-white p-2 rounded">
          Login
        </button>

        <p className="mt-4 text-center">
          No account ?
          <Link
            to="/register"
            className="text-blue-600 ml-1"
          >
            Register
          </Link>
        </p>

      </form>

    </div>
  );
}

export default Login;