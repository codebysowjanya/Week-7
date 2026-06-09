import { Pencil, Trash2 } from "lucide-react";
import UserAvatar from "./UserAvatar";

function UserTable({
  users,
  onDeleteUser,
  onEditUser,
}) {
  return (
    <div className="bg-slate-800 rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-white mb-6">
        User Management
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-white">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left pb-4">User</th>
              <th className="text-left pb-4">Email</th>
              <th className="text-left pb-4">Role</th>
              <th className="text-left pb-4">Status</th>
              <th className="text-left pb-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b border-slate-700"
              >
                <td className="py-4">
                  <UserAvatar
                    src={user.avatar}
                    name={user.name}
                  />
                </td>

                <td>{user.email}</td>

                <td>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                    {user.role}
                  </span>
                </td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      user.status === "Active"
                        ? "bg-green-500/20 text-green-300"
                        : user.status === "Inactive"
                        ? "bg-red-500/20 text-red-300"
                        : "bg-yellow-500/20 text-yellow-300"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

                <td>
                  <div className="flex gap-4">
                    <Pencil
                      size={18}
                      className="cursor-pointer text-blue-400"
                      onClick={() => onEditUser(user)}
                    />

                    <Trash2
                      size={18}
                      className="cursor-pointer text-red-400"
                      onClick={() => onDeleteUser(user.id)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserTable;