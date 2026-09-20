import { useState } from "react";

function ColorPicker() {

    const [color, setColor] = useState("pink")

    const updateColor = (event) => {
        setColor(event.target.value)
    }
    return (
        <>
            <div className="color-picker-component">
                <h1>Color Picker</h1>
                {/* Enclose style to become a object */}
                <div className="color-display" style={{ backgroundColor: color }}>
                    <p>Selected Color: {color}</p>
                </div>

                <label>Choose a color: </label>
                <input type="color" value={color} onChange={updateColor}></input>
            </div>
        </>
    )

}

export default ColorPicker;