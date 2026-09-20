import "./App.css";
import DarkModeToggle from "./DarkModeToggle";

function App() {
  return (
    // <div classNameName="bg-gray-200 flex justify-center items-center h-screen">
    //   <div classNameName="bg-white p-10 rounded-xl shadow-lg flex flex-col justify-center items-center">
    //     <h1 classNameName="text-black font-bold text-2xl">
    //       My beautiful card sent to you guys
    //     </h1>
    //     <p>This is an example related to using TailwindCSS</p>
    //   </div>
    // </div>

    // <div className="mx-auto max-w-md overflow-hidden rounded-xl bg-white shadow-md md:max-w-2xl">
    //   <div className="md:flex">
    //     <div className="md:shrink-0">
    //       <img
    //         className="h-48 w-full object-cover md:h-full md:w-48"
    //         src="/images/building.png"
    //         alt="Modern building architecture"
    //       />
    //     </div>
    //     <div className="p-8">
    //       <div className="text-sm font-semibold tracking-wide text-indigo-500 uppercase">
    //         Company retreats
    //       </div>
    //       <a
    //         href="#"
    //         className="mt-1 block text-lg leading-tight font-medium text-black hover:underline"
    //       >
    //         Incredible accommodation for your team
    //       </a>
    //       <p className="mt-2 text-gray-500">
    //         Looking to take your team away on a retreat to enjoy awesome food
    //         and take in some sunshine? We have a list of places to do just that.
    //       </p>
    //     </div>
    //   </div>
    // </div>

    //md: medium device - use for responsive design, specifically in here, we have set that if the screen belongs to medium size, it will apply flex display
    // <div className="bg-gray-100 p-2">
    //   <ul className="list-none md:flex md:gap-2">
    //     <li className="bg-brand-dark p-2 m-2 text-center rounded-xl text-white">
    //       Item 1
    //     </li>
    //     <li className="bg-blue-500 p-2 m-2 text-center rounded-xl">Item 2</li>
    //     <li className="bg-blue-500 p-2 m-2 text-center rounded-xl">Item 3</li>
    //   </ul>
    // </div>

    //darkMode is set in index.css
    <div className="p-4 bg-white darkMode:bg-brand-dark text-black darkMode:text-white min-h-screen transition-colors duration-300">
      <h1 className="text-2xl font-bold">Welcome to Dark Mode App</h1>
      <p>This is an example of implementing dark mode using TailwindCSS</p>
      <DarkModeToggle />
    </div>
  );
}

export default App;
