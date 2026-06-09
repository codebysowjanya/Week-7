import { useState } from "react";

function CreateUserModal({ isOpen, onClose, onAddUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!name || !email || !role) return;

    onAddUser({
      id: Date.now(),
      name,
      email,
      role,
      status: "Active",
    });

    setName("");
    setEmail("");
    setRole("");

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-slate-800 p-6 rounded-2xl w-96">
        <h2 className="text-2xl font-bold text-white mb-4">
          Create User
        </h2>

        <input
          type="text"
          placeholder="Name"
          className="w-full p-3 rounded-lg bg-slate-700 text-white mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded-lg bg-slate-700 text-white mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Role"
          className="w-full p-3 rounded-lg bg-slate-700 text-white mb-4"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="bg-red-500 px-4 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="bg-purple-500 px-4 py-2 rounded-lg"
          >
            Add User
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateUserModal;