import { Link, useNavigate } from "react-router-dom";

import "./userNavbar.css"


const UserNavbar = () => {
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
            <h2>USER</h2>

            <nav className="menu">
                <Link to="/user/dashboard">Dashboard</Link>
                <Link to="/user/products">Products</Link>
            </nav>

            <button onClick={logout} className="button">Logout</button>





        </div>
    );
};

export default UserNavbar;
