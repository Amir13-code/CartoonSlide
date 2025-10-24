function Button({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full text-xl font-semibold shadow-md transition-all active:scale-95"
    >
      Zər At 🎲
    </button>
  );
}

export default Button;