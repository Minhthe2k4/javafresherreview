import { RotatingLines } from "react-loader-spinner";

const Loader = ({ text }) => {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex flex-col items-center gap-2">
        <RotatingLines
          strokeColor="blue" // Spinner color
          strokeWidth="5" // Thickness of lines
          animationDuration="0.75" // Speed of rotation
          width="96" // Size in px
          visible={true} // Show/hide
        />
        <p className="text-slate-800 text-lg font-medium">
          {text ? text : "Please wait..."}
        </p>
      </div>
    </div>
  );
};

export default Loader;
