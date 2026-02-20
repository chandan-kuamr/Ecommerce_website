import { Outlet } from "react-router-dom";
import "./AdminNavbar.css";
import AdminNavbar from "./AdminNavbar";

const AdminLayout = () => {
  return (
    <div className="admin-container">
<AdminNavbar></AdminNavbar> 
     <div className="admin-content">
        <Outlet /> {/* 👈 child pages render here */}
      </div>
    </div>
  );
};

export default AdminLayout;
