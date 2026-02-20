import { Link, useNavigate } from "react-router-dom";
// import "./AdminLayout"
import "./AdminNavbar.css"


const AdminNavbar = () => {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.clear();
        const isConfirmed = window.confirm(
            "Are you sure you want to  logout in user account?"
        );

        if (!isConfirmed) {
            return;
        }
        navigate("/");
    };

    return (
        <div className="admin-sidebar">
            <h2>Admin</h2>

            <nav className="menu">
                <Link to="/admin/dashboard">Dashboard</Link>
                <Link to="/admin/users">Users</Link>
                <Link to="/admin/products">Products</Link>
                {/* <button onClick={logout} className="button">Logout</button> */}
            </nav>

            <button onClick={logout} className="button">Logout</button>





        </div>
    );
};

export default AdminNavbar;
