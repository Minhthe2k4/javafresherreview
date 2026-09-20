import { useState } from "react";

function LightSwitch() {
    const [isOn, setIsOn] = useState(false);

    const updateFunction = () => {
        if (isOn == false) {
            setIsOn(true);
        } else {
            setIsOn(false);
        }
    }

    return (
        <>
            <button style={!isOn ? { backgroundColor: "darkgray" } : { backgroundColor: "lightgreen" }} className="lightSwitch" onClick={updateFunction}>
                {
                    !isOn ? "Tat" : "Bat"
                }
            </button>
        </>
    );
}

export default LightSwitch;