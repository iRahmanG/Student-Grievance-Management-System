export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const nav = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      nav("/dashboard");
    } catch {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4">
      <div className="bg-white w-full max-w-md p-10 rounded-2xl shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">Welcome Back</h2>
          <p className="text-gray-500 mt-2">Log in to manage your grievances</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <input className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 outline-none transition"
            type="email" placeholder="Student Email" required
            onChange={(e) => setForm({...form, email: e.target.value})}
          />
          <input className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 outline-none transition"
            type="password" placeholder="Password" required
            onChange={(e) => setForm({...form, password: e.target.value})}
          />
          <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transform hover:-translate-y-0.5 transition">
            Sign In
          </button>
        </form>

        <p className="mt-8 text-center text-gray-600">
          New here? <Link to="/register" className="text-indigo-600 font-bold hover:underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
}