import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", category: "Academic" });
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const fetchData = async () => {
    const res = await API.get("/grievances");
    setData(res.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleLogout = () => {
    localStorage.removeItem("token"); // [cite: 11]
    navigate("/");
  };

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/grievances", form); // [cite: 10]
    setForm({ title: "", description: "", category: "Academic" });
    fetchData();
  };

  const del = async (id) => {
    await API.delete(`/grievances/${id}`); // [cite: 10]
    fetchData();
  };

  const searchData = async () => {
    const res = await API.get(`/grievances/search?title=${search}`); // [cite: 10]
    setData(res.data);
  };

  const toggleStatus = async (id, currentStatus) => {
    const status = currentStatus === "Pending" ? "Resolved" : "Pending";
    await API.put(`/grievances/${id}`, { status }); // [cite: 10]
    fetchData();
  };

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans">
      <Sidebar />
      <div className="flex-1 p-10">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-800">Student Grievances</h2>
          <button onClick={handleLogout} className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">Logout</button>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          <form onSubmit={submit} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 h-fit">
            <h3 className="text-xl font-bold mb-6 text-gray-700">Report an Issue</h3>
            <input className="w-full mb-4 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Title" value={form.title} onChange={(e)=>setForm({...form, title: e.target.value})} required />
            <select className="w-full mb-4 p-3 border rounded-lg outline-none" value={form.category} onChange={(e)=>setForm({...form, category: e.target.value})}>
              <option>Academic</option><option>Hostel</option><option>Transport</option><option>Other</option>
            </select>
            <textarea className="w-full mb-6 p-3 border rounded-lg h-32 outline-none" placeholder="Explain the issue..." value={form.description} onChange={(e)=>setForm({...form, description: e.target.value})} required />
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition">Submit Grievance</button>
          </form>

          <div className="lg:col-span-2 space-y-6">
            <div className="flex shadow-sm rounded-lg overflow-hidden border bg-white">
              <input className="flex-1 p-3 outline-none" placeholder="Search by title..." onChange={(e)=>setSearch(e.target.value)} />
              <button onClick={searchData} className="bg-gray-800 text-white px-8 py-3 hover:bg-black transition">Search</button>
            </div>
            {data.map(item => (
              <div key={item._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">{item.category}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${item.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{item.status}</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-800">{item.title}</h4>
                  <p className="text-gray-500 mt-1">{item.description}</p>
                </div>
                <div className="flex gap-4">
                  <button onClick={()=>toggleStatus(item._id, item.status)} className="text-blue-600 font-semibold text-sm hover:underline">Update</button>
                  <button onClick={()=>del(item._id)} className="text-red-500 font-semibold text-sm hover:underline">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}