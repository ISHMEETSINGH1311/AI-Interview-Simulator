import { Link } from "react-router-dom";


function NotFound() {

  return (

    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">

      <h1 className="text-8xl font-black mb-6">

        404

      </h1>

      <p className="text-zinc-400 text-2xl mb-10">

        Page not found

      </p>

      <Link

        to="/"

        className="bg-gradient-to-r from-cyan-500 to-purple-500 px-8 py-4 rounded-2xl font-bold"

      >

        Go Home

      </Link>

    </div>

  );

}

export default NotFound;