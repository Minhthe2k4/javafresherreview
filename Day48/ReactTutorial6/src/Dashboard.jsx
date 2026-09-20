import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const handleLogout = () => {
    // Programmatically navigate to the /dashboard route
    navigate("/");
  }
  return (
    <div className="flex flex-col justify-center items-center h-screen gap-10">
      <h1>Dashboard</h1>

        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={handleLogout}>
                Logout
        </button>
    </div>
  );
}

export default Dashboard;
