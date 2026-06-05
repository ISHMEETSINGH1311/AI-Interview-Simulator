import Navbar from "./Navbar";

import Footer from "./landing/Footer";
function Layout({ children }) {

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* GLOBAL BACKGROUND */}

      <div className="fixed inset-0 -z-10">

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-500/20 blur-[140px] rounded-full" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/20 blur-[140px] rounded-full" />

      </div>

      {/* NAVBAR */}

      <Navbar />

      {/* PAGE CONTENT */}

      <main className="min-h-screen">

        {children}

      </main>

      {/* FOOTER */}

      <Footer />

    </div>

  );

}

export default Layout;