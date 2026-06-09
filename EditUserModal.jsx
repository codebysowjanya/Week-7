import { useState, useEffect } from "react";

function EditUserModal({
  isOpen,
  onClose,
  selectedUser,
  onUpdateUser,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    if (selectedUser) {
      setName(selectedUser.name);
      setEmail(selectedUser.email);
      setRole(selectedUser.role);
    }
  }, [selectedUser]);

  if (!isOpen || !selectedUser) return null;

  const handleSave = () => {
    onUpdateUser({
      ...selectedUser,
      name,
      email,
      role,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-slate-800 p-6 rounded-2xl w-96">
        <h2 className="text-2xl font-bold text-white mb-4">
          Edit User
        </h2>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded-lg bg-slate-700 text-white mb-3"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 rounded-lg bg-slate-700 text-white mb-3"
        />

        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full p-3 rounded-lg bg-slate-700 text-white mb-4"
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="bg-red-500 px-4 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-purple-500 px-4 py-2 rounded-lg"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditUserModal;