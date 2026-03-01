import Home from "./views/Home/Home";
import Navbar from "./components/Navbar/Navbar";
import MyAppointments from "./views/Appointments/MyAppointments";
import Register from "./views/Register/Register";
import Login from "./views/Login/Login";
import Profile from "./views/Profile/Profile";
import Schedule from "./views/Schedule/Schedule";
import ErrorPage from "./views/Error/ErrorPage";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function App() {
  const [isLogged, setIsLogged] = useState(localStorage.getItem("user"));
  const navigate = useNavigate();

  useEffect(() => {
    if (
      !isLogged &&
      location.pathname !== "/login" &&
      location.pathname !== "/register" &&
      location.pathname !== "/"
    ) {
      navigate("/");
    }
  }, []);

  return (
    <>
      <Navbar isLogged={isLogged} setIsLogged={setIsLogged} />
      {!isLogged ? (
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="register" element={<Register />} />
            <Route path="login" element={<Login setIsLogged={setIsLogged} />} />
          </Routes>
        </div>
      ) : (
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="appointments" element={<MyAppointments />} />
            <Route path="profile" element={<Profile />} />
            <Route path="schedule" element={<Schedule />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </div>
      )}
    </>
  );
}

export default App;
