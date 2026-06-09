import { Bell } from "lucide-react";
import { useState } from "react";

import ThemeToggle from "./ThemeToggle";
import NotificationDropdown from "./NotificationDropdown";

function Navbar({ darkMode, setDarkMode }) {
  const [showNotifications, setShowNotifications] =
    useState(false);

  return (
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-4xl font-bold">
        Dashboard
      </h2>

      <div className="flex items-center gap-4 relative">
        <ThemeToggle
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <button
          onClick={() =>
            setShowNotifications(
              !showNotifications
            )
          }
          className="relative"
        >
          <Bell size={24} />
        </button>

        {showNotifications && (
          <NotificationDropdown />
        )}

        <img
          src="https://i.pravatar.cc/150?img=10"
          alt="Profile"
          className="w-12 h-12 rounded-full border-2 border-purple-500"
        />
      </div>
    </div>
  );
}

export default Navbar;