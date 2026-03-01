import axios from "axios";
import { useState, useEffect } from "react";

const Profile = () => {
  const [userData, setUserData] = useState({});

  const userId = localStorage.getItem("user");

  const fetchUserData = () => {
    axios
      .get(`http://localhost:3000/users/${userId}`)
      .then((res) => setUserData(res.data.data))
      .catch((err) => console.log(err.response.data.msg));
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  return (
    <>
      <h1>Mi Perfil</h1>
      <p>Nombres: {userData.first_name}</p>
      <p>Apellidos: {userData.last_name} </p>
      <p>email: {userData.email}</p>
    </>
  );
};

export default Profile;
