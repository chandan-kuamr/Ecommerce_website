import { Routes, Route } from "react-router-dom";
import Signup from "./Signup";
import Login from "./Login";
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserDashboard from "./pages/user/UserDashboard"; // ✅ default import
import ProtectedRoute from "./Protectedroute"; // ✅ correct casing
import AdminLayout from "./pages/admin/AdminLayout";
import AdminUserList from "./pages/admin/AdminUserList";
import AdminProductList from "./pages/admin/AdminProductList";
import UserProductList from "./pages/user/UserProductList";
import UserLayout from "./pages/user/UserLayout";

const App = () => {
  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<Login />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<AdminUserList />} />
        <Route path="products" element={<AdminProductList />} />
      </Route>



       <Route
        path="/user"
        element={
          <ProtectedRoute role="member">
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<UserDashboard></UserDashboard>} />
        <Route path="products" element={<UserProductList></UserProductList>} />
      </Route>

    </Routes>
  );
};

export default App;
