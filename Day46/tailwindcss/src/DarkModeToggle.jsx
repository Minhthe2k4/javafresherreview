import { useState, useEffect } from "react";

function DarkModeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (isDarkMode) {
      //Add class dark into <html> card
      //DocumentElement is an attribute which is used to directly point to the original HTML element of all HTML documents
      //classList: used to remove, add or check CSS class of one HTML element
      document.documentElement.classList.add("dark");
      //localStorage: used to store data in the browser
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  return (
    <>
      <button
        className="mt-4 dark:bg-gray-50 dark:text-black  px-4 py-2 bg-brand-primary text-white rounded-xl"
        onClick={() => setIsDarkMode(!isDarkMode)}
      >
        Toggle Dark Mode
      </button>
    </>
  );
}
export default DarkModeToggle;
