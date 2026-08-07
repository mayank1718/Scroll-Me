import React, { useState } from "react";
import FormGroup from "../components/FormGroup";
import SubmitButton from "../components/SubmitButton";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { loading, handleRegister } = useAuth();

  if (loading) {
    return (
      <main className="h-screen w-full flex justify-center items-center text-3xl text-slate-200">
        {" "}
        <h1>Registration in progress...</h1>{" "}
      </main>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const success = await handleRegister({ username, email, password });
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
        <h1 className="text-2xl text-slate-200">Register</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
          <FormGroup
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            label="username"
            type="text"
          />
          <FormGroup
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            label="email"
            type="email"
          />
          <FormGroup
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            label="password"
            type="password"
          />
          <SubmitButton name="Register" />
        </form>
        <p className="text-slate-200 mt-2">
          {" "}
          You have account{" "}
          <Link to="/login" className="text-blue-400">
            Login
          </Link>{" "}
        </p>
      </div>
    </main>
  );
};

export default Register;
