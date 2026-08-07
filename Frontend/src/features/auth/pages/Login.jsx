import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FormGroup from "../components/FormGroup";
import SubmitButton from "../components/SubmitButton";
import { useAuth } from "../hooks/useAuth";
const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { loading, handleLogin } = useAuth();

  if (loading) {
    return (
      <main className="h-screen w-full bg-slate-950 flex justify-center items-center text-3xl text-slate-200">
        {" "}
        <h1>Login user...</h1>{" "}
      </main>
    );
    }
    

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const success = await handleLogin({ username, password });
      if (success) {
        navigate("/");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <main className="bg-slate-950 w-full h-screen flex justify-center items-center">
      <div>
        <h1 className="text-2xl text-slate-200">Login</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
          <FormGroup
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            label="username"
            type="text"
          />
          <FormGroup
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            label="password"
            type="password"
          />
          <SubmitButton name="Login" />
        </form>
        <p className="text-slate-200 mt-2">
          {" "}
          You don't have an account{" "}
          <Link to="/register" className="text-blue-400">
            Register
          </Link>{" "}
        </p>
      </div>
    </main>
  );
};

export default Login;
