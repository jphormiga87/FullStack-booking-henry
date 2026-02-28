import Home from "./views/Home/Home";
import Navbar from "./components/Navbar/Navbar";
import MyAppointments from "./views/Appointments/MyAppointments";
import Register from "./views/Register/Register";
import Login from "./views/Login/Login";
import Profile from "./views/Profile/Profile";
import Schedule from "./views/Schedule/Schedule";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="appointments" element={<MyAppointments />} />
          <Route path="register" element={<Register />} />
          <Route path="login" element={<Login />} />
          <Route path="profile" element={<Profile />} />
          <Route path="schedule" element={<Schedule />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
