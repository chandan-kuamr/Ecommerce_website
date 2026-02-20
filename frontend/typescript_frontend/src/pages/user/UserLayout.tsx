import { Outlet } from "react-router-dom";
import "./UserNavbar.css";
import UserNavbar from "./UserNavbar";

const UserLayout = () => {
  return (
    <div className="admin-container">
<UserNavbar></UserNavbar>
     <div className="admin-content">
        <Outlet /> {/* 👈 child pages render here */}
      </div>
    </div>
  );
};

export default UserLayout;
