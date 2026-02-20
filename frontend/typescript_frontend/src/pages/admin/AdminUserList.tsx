
import { useEffect, useState } from "react";
import {
    getUsers,
    deleteUser,
    //   updateUserRole
} from "../../services/admin.api";

import "./userlist.css"

interface User {
    _id: string;
    name: string;
    email: string;
    number: string;
    role: string;
}

const AdminUsersList = () => {
    const [users, setUsers] = useState<User[]>([]);

    const fetchUsers = async () => {
        const res = await getUsers();
        setUsers(res.data);
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (id: string) => {
        if (!window.confirm("Delete this user?")) return;

        await deleteUser(id);
        fetchUsers();
    };

    //   const handleRoleChange = async (id: string, role: string) => {
    //     await updateUserRole(id, role);
    //     fetchUsers();
    //   };

    return (
        <>
            <h2>Users List</h2>

            <table border={1} cellPadding={10} width="100%" className="admin-table"  >
                <thead>
                    <tr style={{ textAlign: 'left' }}>
                        <th >Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        {/* <th>Role</th> */}
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => (
                        <tr key={user._id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.number}</td>

                            {/* <td>
                <select
                  value={user.role}
                  onChange={(e) =>
                    handleRoleChange(user._id, e.target.value)
                  }
                >
                  <option value="member">Member</option>
                  <option value="admin">Admin</option>
                </select>
              </td> */}

                            <td>
                                <button onClick={() => handleDelete(user._id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};

export default AdminUsersList;
