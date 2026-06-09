function UserAvatar({ src, name }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src={src}
        alt={name}
        className="w-10 h-10 rounded-full border-2 border-purple-500"
      />

      <span className="font-medium">{name}</span>
    </div>
  );
}

export default UserAvatar;