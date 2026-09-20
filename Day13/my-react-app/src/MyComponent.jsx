import { useState } from "react";

//onChange = event handler used primarily with form elements
//             like <input>, <select>, <textarea>, etc.
//             It listens for changes in the input value changes => change simultaneously



//Update the state of objects


//Update array of objects

function MyComponent() {

    //UseState return array with 2 elements: [value, setValue]
    //Value = Current state
    //SetValue = Function to update state
    // const [name, setName] = useState("Guest");
    // const [age, setAge] = useState(0);
    // const [isStudent, setIsStudent] = useState(false);


    // const [name, setName] = useState("Guest");
    // const [quantity, setQuantity] = useState(0);
    // const [comment, setComment] = useState("");
    // const [paymentMethod, setPaymentMethod] = useState("Visa");
    // const [shipping, setShipping] = useState("");


    //Practice of update state of objects

    //Practice of update state of arrays

    // const [car, setCar] = useState({
    //     year: 2024,
    //     make: "Toyota",
    //     model: "Corolla"
    // })

    // const [foods, setFoods] = useState(["Apple", "Banana", "Orange", "Mango"]);


    const [cars, setCars] = useState([]);
    const [carYear, setCarYear] = useState(new Date().getFullYear());
    const [carMake, setCarMake] = useState("");
    const [carModel, setCarModel] = useState("");

    function handleAddCar() {
        const carObject = {
            carYear: carYear,
            carMake: carMake,
            carModel: carModel
        }

        setCars(prevCar => [...prevCar, carObject]);
        
        // Reset ô nhập liệu sau khi thêm
        setCarYear(new Date().getFullYear());
        setCarMake("");
        setCarModel("");
    }

    function handleRemoveCar(index) {
        setCars(prevCar => prevCar.filter((_, i) => i !== index));
    }

    function handleChangeCarYear(event) {
        setCarYear(event.target.value);
    }

    function handleChangeCarMake(event) {
        setCarMake(event.target.value);
    }

    function handleChangeCarModel(event) {
        setCarModel(event.target.value);
    }
    // function handleAddFood() {
    //     const newFood = document.getElementById("foodInput").value;
    //     setFoods(prevFoods => [...prevFoods, newFood])
    // }

    //We can't use push() or pop() directly to the state array, because React can't detect the change
    // => must use filter or slice()
    // function handleDeleteFood(index) {

    //     //Use _ to indicate that we don't use the food parameter
    //     //If the condition i !== index is true, then the element will be kept
    //     setFoods(prevFoods => prevFoods.filter((_, i) => i !== index));
    // }

    // const handleYearChange = (event) => {
    //     // If we don't use "...car", the other properties will be lost. This will help retain the other properties of the object
    //     // We will use updater function if we need to update the state based on the previous state, which means we need to use the previous state value to update the current state value

    //     setCar(car => ({
    //         ...car,
    //         year: event.target.value
    //     }));  
    // }

    // const handleMakeChange = (event) => {
    //     setCar({
    //         ...car,
    //         make: event.target.value
    //     })
    // }

    // const handleModelChange = (event) => {
    //     setCar({
    //         ...car,
    //         model: event.target.value
    //     })
    // }

    // const updateName = () => {
    //     setName("Minh The");
    // }

    // const incrementAge = () => {
    //     setAge(age + 1);
    // }

    // const toggleStudent = () => {
    //     setIsStudent(!isStudent);
    // }

    // function handleNameChange(event) {
    //     setName(event.target.value);
    // }

    // function handleQuantityChange(event) {
    //     setQuantity(Number(event.target.value));
    // }

    // function handleCommentChange(event) {
    //     setComment(event.target.value);
    // }

    // function handlePaymentMethodChange(event) {
    //     setPaymentMethod(event.target.value);
    // }

    // function handleShippingChange(event) {
    //     setShipping(event.target.value);
    // }
    //If you want to display any changes => use setter function

    return (

        // <div>
        //     <p>Name: {name}</p>
        //     <button onClick={updateName}>Set Name</button>

        //     <p>Age: {age}</p>
        //     <button onClick={incrementAge}>Increment Age</button>

        //     <p>Is Student: {isStudent ? "Yes" : "No"}</p>
        //     <button onClick={toggleStudent}>Toggle Student</button>
        // </div>


        // <div>
        //     <input type="text" placeholder="Enter your name" onChange={handleNameChange} />
        //     <p>Welcome {name}!</p>

        //     <input type="number" placeholder="Enter quantity" onChange={handleQuantityChange} />
        //     <p>Quantity: {quantity}</p>

        //     <textarea placeholder="Enter your comment" onChange={handleCommentChange} />
        //     <p>Comment: {comment}</p>

        //     <select value={paymentMethod} onChange={handlePaymentMethodChange}>
        //         <option value="">Select an option</option>
        //         <option value="Visa">Visa</option>
        //         <option value="Mastercard">Mastercard</option>
        //         <option value="American Express">American Express</option>
        //     </select>
        //     <p>Payment Method: {paymentMethod}</p>

        /*
        The same name is used for radio buttons to make them work together.
        value = "Pick up" & "Delivery" is the thing that will be sent to event.target.value when you click a button
        checked = shipping === "Pick up" checks if the shipping state is equal to the value of the button, if it is, the radio button will be checked
        implement onChange
        */

        //     <p>Shipping:</p>
        //     <input type="radio" name="shipping" value="Pick up" id="pickUp" checked={shipping === "Pick up"} onChange={handleShippingChange}></input>
        //     <label htmlFor="pickUp">Pick up</label>
        //     <br></br>
        //     <input type="radio" name="shipping" value="Delivery" id="delivery" checked={shipping === "Delivery"} onChange={handleShippingChange}></input>
        //     <label htmlFor="delivery">Delivery</label>
        //     <p>Shipping: {shipping}</p>
        // </div>

        // <div>
        //     <p>
        //         My favourite car is {car.year} {car.make} {car.model}
        //         <input type="number" value={car.year} onChange={handleYearChange}></input>
        //         <input type="text" value={car.make} onChange={handleMakeChange}></input>
        //         <input type="text" value={car.model} onChange={handleModelChange}></input>

        //     </p>
        // </div>
        // <div>
        //     <h2>List of foods</h2>
        //     <ul>
        //         {
        //             foods.map((food, index) =>
        //                 <li key={index}>
        //                     {food}
        //                     <button onClick={() => handleDeleteFood(index)}>Delete</button>
        //                 </li>
        //             )
        //         }
        //     </ul>
        //     <input type="text" id="foodInput" placeholder="Enter a food"></input>
        //     <button onClick={handleAddFood}>Add Food</button>
        // </div>

        <div>
            <h2>List of Cars</h2>
            <ul>
                {
                    cars.map((car, index) => (
                        <li key={index}>
                            Production year: {car.carYear}<br />
                            Car make: {car.carMake}<br />
                            Car model: {car.carModel}<br />
                            <button onClick={() => handleRemoveCar(index)}>Remove</button>
                        </li>
                    ))
                }
            </ul>
            <label htmlFor="year">Production year: </label>
            <input type="number" id="year" value={carYear} onChange={handleChangeCarYear}></input><br />
            <label htmlFor="carMake">Car make: </label>
            <input type="text" id="carMake" value={carMake} onChange={handleChangeCarMake}></input><br />
            <label htmlFor="carModel">Car model: </label>
            <input type="text" id="carModel" value={carModel} onChange={handleChangeCarModel}></input><br />
            <button id="submit" onClick={handleAddCar}>Add car</button>
        </div>
    );

}

export default MyComponent

//2:49:09