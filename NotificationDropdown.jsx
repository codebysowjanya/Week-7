function NotificationDropdown() {
  const notifications = [
    "New user registered",
    "Revenue increased by 8%",
    "Order #1234 completed",
    "System update available",
  ];

  return (
    <div className="absolute right-0 mt-3 w-72 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 z-50">
      <div className="p-4 border-b border-slate-700">
        <h3 className="text-white font-bold">
          Notifications
        </h3>
      </div>

      <div className="p-2">
        {notifications.map((item, index) => (
          <div
            key={index}
            className="p-3 rounded-lg hover:bg-slate-700 text-gray-300 cursor-pointer"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default NotificationDropdown;