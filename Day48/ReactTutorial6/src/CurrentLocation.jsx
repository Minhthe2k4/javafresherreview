import { useLocation } from "react-router-dom";

const CurrentLocation = () => {
    const location = useLocation();

    return (
        // Display the current location's pathname
        <h3>Current Location: {location.pathname}</h3>
    );
}

export default CurrentLocation;