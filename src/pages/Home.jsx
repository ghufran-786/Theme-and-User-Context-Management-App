import React from "react";
import { useTheme } from "../contexts/ThemeContext";
import { useUser } from "../contexts/UserContext";

const Home = () => {
  const { theme } = useTheme();
  const { user } = useUser();

  return (
    <div className="page home-page">
      <h1>Welcome {user ? user.name : "Guest"}!</h1>
      <p>
        Current theme: <strong>{theme}</strong>
      </p>

      <div className="card">
        <h3>About this demo</h3>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsum
          doloremque, ratione natus debitis deleniti, suscipit necessitatibus
          ipsa adipisci enim autem ab placeat quae culpa! Quae?
        </p>
      </div>
    </div>
  );
};

export default Home;
