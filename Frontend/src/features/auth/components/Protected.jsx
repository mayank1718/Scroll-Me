import React from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const Protected = ({ children }) => {
  const { loading, user } = useAuth();

  const navigate = useNavigate();

  if (!user) {
    return navigate("/login");
  }

  if (loading) {
    return (
      <main className="h-screen w-full bg-slate-950 flex justify-center items-center text-3xl text-slate-200">
        {" "}
        <h1>Loading...</h1>{" "}
      </main>
    );
  }

  return children;
};

export default Protected;
