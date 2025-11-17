import React from "react";
import { useUser } from "../contexts/UserContext";

const Profile = () => {
  const { user } = useUser();

  if (!user) {
    return <div className="page"><p>Please log in to view profile.</p></div>;
  }

  return (
    <div className="page profile-page">
      <h1>{user.name}'s Profile</h1>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>About:</strong> Dummy user data.</p>
    </div>
  );
};

export default Profile;
