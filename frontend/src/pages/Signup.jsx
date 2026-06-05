import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function handleSignup() {

    if (name && email && password) {

      localStorage.setItem(
        "user",
        JSON.stringify({
          name,
          email
        })
      );

      navigate("/login");

    } else {

      alert("Fill all fields");

    }

  }

  return (

    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">

      <div className="bg-zinc-900 p-10 rounded-3xl w-full max-w-md">

        <h1 className="text-5xl font-bold mb-8 text-center">
          Signup
        </h1>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-4 rounded-xl bg-zinc-800 mb-5 outline-none"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-4 rounded-xl bg-zinc-800 mb-5 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-4 rounded-xl bg-zinc-800 mb-8 outline-none"
        />

        <button
          onClick={handleSignup}
          className="w-full bg-white text-black py-4 rounded-xl font-bold hover:scale-105 transition"
        >
          Signup
        </button>

        <p className="text-zinc-400 mt-6 text-center">

          Already have an account?

          {" "}

          <Link
            to="/login"
            className="text-blue-400"
          >
            Login
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Signup;