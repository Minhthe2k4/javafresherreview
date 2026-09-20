import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  const handleLogin = () => {
    // Programmatically navigate to the /dashboard route
    navigate("/dashboard");
  }
  return (
    <div className="flex flex-col justify-center items-center h-screen gap-10">
      <h1>Home</h1>
      
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Home;
