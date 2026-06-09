import {
  UserPlus,
  DollarSign,
  ShoppingCart,
  Settings,
} from "lucide-react";

function RecentActivity() {
  const activities = [
    {
      icon: <UserPlus size={18} />,
      title: "New user registration",
      time: "2 minutes ago",
      color: "bg-purple-500",
    },
    {
      icon: <DollarSign size={18} />,
      title: "Revenue milestone",
      time: "15 minutes ago",
      color: "bg-green-500",
    },
    {
      icon: <ShoppingCart size={18} />,
      title: "Order completed",
      time: "1 hour ago",
      color: "bg-orange-500",
    },
    {
      icon: <Settings size={18} />,
      title: "System update",
      time: "3 hours ago",
      color: "bg-pink-500",
    },
  ];

  return (
    <div className="bg-slate-800 rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-white mb-6">
        Recent Activity
      </h2>

      <div className="space-y-4">
        {activities.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-4 border-b border-slate-700 pb-4"
          >
            <div className={`${item.color} p-3 rounded-lg text-white`}>
              {item.icon}
            </div>

            <div>
              <p className="text-white font-medium">
                {item.title}
              </p>

              <p className="text-gray-400 text-sm">
                {item.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivity;