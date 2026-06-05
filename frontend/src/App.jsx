import { useEffect, useState } from "react";
import {
  Routes,
  Route
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import Loader from "./components/Loader";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Companies from "./pages/Companies";
import CompanyDetails from "./pages/CompanyDetails";
import Interview from "./pages/Interview";
import Results from "./pages/Results";
import UploadResume from "./pages/UploadResume";
import History from "./pages/History";
import NotFound from "./pages/NotFound";

function App() {

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const timer =
      setTimeout(() => {

        setLoading(false);

      }, 2500);

    return () =>
      clearTimeout(timer);

  }, []);

  if (loading) {

    return <Loader />;

  }

  return (

    <>

      <Toaster position="top-right" />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/companies"
          element={<Companies />}
        />

        <Route
          path="/company-details"
          element={<CompanyDetails />}
        />

        <Route
          path="/interview"
          element={<Interview />}
        />

        <Route
          path="/results"
          element={<Results />}
        />

        <Route
          path="/upload-resume"
          element={<UploadResume />}
        />

        <Route
          path="/history"
          element={<History />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </>

  );

}

export default App;