function Navbar() {
  return (
    <nav className="bg-slate-800 px-6 py-4 flex items-center justify-between">
      <span className="text-white font-bold text-lg">MyApp</span>

      <div className="hidden md:flex gap-6">
        {["Home", "About", "Contact"].map((link) => (
          <a
            key={link}
            href="#"
            className="text-slate-300 hover:text-white transition-colors"
          >
            {link}
          </a>
        ))}
      </div>

      <button
        className="bg-indigo-500 text-white px-4 py-2 rounded-lg
                        hover:bg-indigo-600 text-sm font-medium"
      >
        Sign In
      </button>
    </nav>
  );
}

export default Navbar;
