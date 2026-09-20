import { Link, Outlet, useSearchParams } from "react-router-dom";

function About() {

  const [searchParams, setSearchParams] = useSearchParams();
  const topic = searchParams.get("topic") || "No topic selected";

  //window.location.search: it's a property that will return the query parameters in the URL
  const urlParams = new URLSearchParams(window.location.search);
  const topicFromUrl = urlParams.get("topic") || "No topic selected";
  console.log("Topic from URL:", topicFromUrl);

  const handleTopicChange = (newTopic) => {
    setSearchParams({ topic: newTopic }); // update the topic query parameter
  }
  return (
    <div className="flex flex-col mt-8 justify-center items-center min-h-screen">
      <h1>About</h1>
      <nav className="mt-8">
        <ul className="flex gap-4 text-[10px] text-blue-500">
          <li><Link to="team" className="hover:underline">Our team</Link></li>
          <li><Link to="/" className="hover:underline">Back to home</Link></li>
        </ul>
      </nav>


      <div className="mt-8">
        <h3 className="text-lg font-semibold">Choose a topic: </h3>
        <div className="flex gap-4 mt-2">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => handleTopicChange("team")}>
            Team
          </button>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => handleTopicChange("mission")}>
            Mission
          </button>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => handleTopicChange("vision")}>
            Vision
          </button>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold">Current topic: </h3>
        <p className="mt-2">{topic}</p>
      </div>

      <div className="mt-8">
        {/* Use outlet to render nested routes */}
          <Outlet />
      </div>
    </div>
  );
}


export default About;
