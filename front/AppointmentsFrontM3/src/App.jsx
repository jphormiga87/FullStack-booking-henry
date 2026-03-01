import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { ThemeProvider } from "styled-components";

import { theme } from "./styles/theme";
import { GlobalStyles } from "./styles/GlobalStyles";

import { MainWrapper } from "./components/ui/FormElements";

import Home from "./views/Home/Home";
import Navbar from "./components/Navbar/Navbar";
import MyAppointments from "./views/Appointments/MyAppointments";
import Register from "./views/Register/Register";
import Login from "./views/Login/Login";
import Profile from "./views/Profile/Profile";
import Schedule from "./views/Schedule/Schedule";
import ErrorPage from "./views/Error/ErrorPage";

function App() {
  const [isLogged, setIsLogged] = useState(localStorage.getItem("user"));
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (
      !isLogged &&
      location.pathname !== "/login" &&
      location.pathname !== "/register" &&
      location.pathname !== "/"
    ) {
      navigate("/");
    }
  }, [isLogged, location.pathname, navigate]);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />

      <Navbar isLogged={isLogged} setIsLogged={setIsLogged} />

      <MainWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login setIsLogged={setIsLogged} />} />

          {isLogged && (
            <>
              <Route path="/appointments" element={<MyAppointments />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/schedule" element={<Schedule />} />
            </>
          )}

          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </MainWrapper>
    </ThemeProvider>
  );
}

export default App;
