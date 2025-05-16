import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login/login";
import Signup from "./components/Login/signup";
import ForgotPass from "./components/Login/forgotPass";
import { SnackbarProvider } from "notistack";
import Sidebar from "./components/Sidebar/Sidebar";
import Home from "./components/Home/Home";
import Layout from "./layout/Layout";
import Introduce from "./components/Home/Introduce";

const App = () => {
  return (
    <SnackbarProvider maxSnack={10}>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Login />} />
            <Route path="/home" element={<Home />} />
            <Route path="/introduce" element={<Introduce />} />
            <Route path="/sidebar" element={<Sidebar />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgotPass" element={<ForgotPass />} />
          </Route>
        </Routes>
      </Router>
    </SnackbarProvider>
  );
};
export default App;
