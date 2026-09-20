import { useState, useEffect, useRef } from "react";
import "./App.css";
import MyButton from "./MyButton";
import ProfileCard from "./ProfileCard";
import MouseTracker from "./MouseTracker";
import ParentComponent from "./ParentComponent";
import DigitalClock from "./DigitalClock";
import PriceTracker from "./PriceTracker";

function App() {
  //Prop with array
  // const hobby1 = ["Reading", "Coding", "Gaming"];
  // const hobby2 = ["Swimming", "Running", "Hiking"]

  // const handledClick = (hobby) => {
  //   alert(`Hobby ${hobby} is clicked`);
  // }

  // const AliceProfile = {
  //   name: "Lam",
  //   age: 26,
  //   isMember: false,
  //   hobbies: hobby1,
  //   onHobbyClick: handledClick
  // }

  // const CharlieProfile = {
  //   name: "Charlie",
  //   age: 25,
  //   isMember: true,
  //   hobbies: hobby2,
  //   onHobbyClick: handledClick
  // }

  // React Hooks
  // Usestate: It returns the state and a function to update that particular state
  // State updates are async
  // Use updater function for multiple state updates
  // Updater function is an arrow function or a simple function
  // that is passed when updating the state of a particular variable
  // or component in React

  // const [count, setCount] =  useState(0);
  // const [step, setStep] = useState(1);

  // const increment = () => {
  //   setCount(count + step);
  // }

  // State updates are asynchronous
  // Không lưu/cập nhật ngay: Khi dòng 1 (setCount) chạy, React không thay đổi giá trị của count ngay lập tức mà đẩy yêu cầu đó vào một hàng đợi (queue).
  // Dòng 2 tiếp tục chạy: Khi dòng 2 chạy, vì count cũ chưa hề thay đổi, nó tiếp tục đẩy thêm một yêu cầu nữa vào queue.
  // Batching quyết định kết quả cuối cùng: Sau khi các dòng lệnh chạy xong, cơ chế Batching của React mới gom tất cả yêu cầu trong
  // queue lại, tính toán và quyết định thực hiện một lần render duy nhất với kết quả cuối cùng.
  // const incrementTwice = () => {
  //   // setCount(count + 1);
  //   // setCount(count + 1);

  //   // Use updater function
  //   // prevCount is having the value of the previous value of count
  //   setCount(prevCount => prevCount + 1)
  //   setCount(prevCount => prevCount + 1)
  // }

  // const decrement = () => {
  //   setCount(count - step)
  // }

  // const stepModification = (e) => {
  //   setStep(parseInt(e.target.value))
  // }

  // You can store arrays, objects or even more
  // complex data structures in state
  // const [counters, setCounters] = useState([]);

  // const addCounters = () => {
  //   setCounters([
  //     ...counters,
  //     {
  //       id: counters.length + 1,
  //       value: 0,
  //     },
  //   ]);
  // };

  // const increment = (id) => {
  //   setCounters(
  //     counters.map((counter) =>
  //       counter.id === id ? { ...counter, value: counter.value + 1 } : counter,
  //     ),
  //   );
  // };

  // const [text, setText] = useState("");
  // const [check, setCheck] = useState(false);
  // const [radio, setRadio] = useState("");
  // const [select, setSelect] = useState("default");

  // const inputText = (event) => {
  //   setText(event.target.value);
  // };

  // const tickCheck = (event) => {
  //   setCheck(event.target.checked);
  // };

  // const tickRadioCheck = (event) => {
  //   setRadio(event.target.value);
  // };

  // const selectOption = (e) => {
  //   setSelect(e.target.value);
  // };

  //Change color
  // const [color, setColor] = useState("white");

  // const listColor = [
  //   "red",
  //   "green",
  //   "blue",
  //   "yellow",
  //   "pink",
  //   "aqua",
  //   "white",
  //   "black",
  // ];

  // const changeColor = (color) => {
  //   setColor(color);
  // };

  // const changeCustomColor = (event) => {
  //   //const customColor = document.getElementById("color-board").value;
  //   setColor(event.target.value);
  // };

  // useEffect Hook lets you run code automatically when sth changes or when
  // a component loads(component loads mean render for the first time). Note that
  // useEffect only runs after the component renders

  //It's like setting a task to happen after the screen updates or when certain data
  // is ready

  // Or it lets you perform side effects in functional components
  // (Side effects will run after the component renders)

  // Mount: when component is first rendered
  // Unmount: when component is removed from the DOM
  // Update: when component is re-rendered

  // Syntax:
  // useEffect(() => {
  //   // Code to run
  // }, [dependency]);

  // Dependency: the code inside useEffect will run only when the value of the dependency changes

  // useEffect(() => {}) // Run after every render(meaning any thing(value,... change))
  // useEffect(() => {}, []) // Run only once after the first render
  // useEffect(() => {}, [dependency]) // Run only when the value of the dependency changes

  // const [count, setCount] = useState(0);
  // const [anotherValue, setAnotherValue] = useState(0);

  //Ham bat dong bo co dac diem la no se khong thay doi gia tri dc tinh toan ngay lap tuc
  // cho den khi ham chay xong
  // const incrementCount = () => {
  //   setCount(count + 1);
  //   document.title = `Count: ${count}`;
  // };

  //Khi dung useEffect thi khi component dc load, thi count se dc set = 0 nhu mac dinh
  // Khi nay do count change => no se thuc thi code ngay trong useEffect
  // const incrementCount = () => {
  //   setCount(count + 1);
  // };

  // const incrementAnotherValue = () => {
  //   setAnotherValue(anotherValue + 1);
  // };

  // useEffect(() => {
  //   document.title = `Count: ${count}`;
  //   console.log("UserEffect triggered");
  // }, [count]);

  // useRef
  // - persist values across renders
  // - does not cause the component to re-render when the value changes
  // - when rendering for the first time, it will use the initial value
  // - when re-renders, it will still use the value of ref from the previous render

  // const myRef = useRef("Hello world");

  // myRef returns an object containing current value
  // We can change the value of ref by using .current

  // console.log(myRef.current); //return Hello World

  // const [stateCount, setStateCount] = useState(0);
  // const refCount = useRef(0);

  // const incrementStateCount = () => {
  //   setStateCount((prevStateCount) => prevStateCount + 1);
  // };

  // const incrementRefCount = () => {
  //   refCount.current = refCount.current + 1;
  // };

  // const inputRef = useState(null);

  // const focusInput = () => {
  //   inputRef.current.focus();
  //   inputRef.current.style.backgroundColor = "yellow";
  // };

  // const resetFocus = () => {
  //   inputRef.current.value = "";
  //   inputRef.current.style.backgroundColor = "white";
  // };
  return (
    // <div className="screen-container">
    //   {/* <MyButton /> */}
    //   {/* <h1>Hello</h1> */}
    //   {/* Using props (can pass multiple props here) */}
    //   {/* In some situation, you want to pass number -> use {} */}
    //   {/* <ProfileCard name = "Alice" age = "23" num = {10}/> */}
    //   {/*If you want to pass to a boolean property -> use {}*/}
    //   {/* When don't use spread operator */}
    //   {/* <ProfileCard
    //         name = "Lam"
    //         age = {26}
    //         isMember={false}
    //         hobbies = {hobby1}
    //         onHobbyClick={handledClick}
    //   /> */}

    //   {/* <div className='app-container'>
    //     <h3>Count: {count}</h3>
    //     <input type = "number" value={step} onChange = {stepModification}></input>
    //     <button onClick={increment}>Increase</button>
    //     <button onClick={decrement}>Decrease</button>
    //     <button onClick={incrementTwice}> +2 </button>
    //   </div> */}

    //   {/* Using spread operator */}
    //   {/* <ProfileCard {...AliceProfile}/>
    //   <ProfileCard {...CharlieProfile}/> */}

    //   {/* <button onClick={addCounters}>Add count</button>

    //   <ul>
    //     {counters.map((item) => {
    //       return (
    //         <li style={{ listStyleType: "none" }} key={item.id}>
    //           {`Counter ${item.id}: ${item.value}`}
    //           <button onClick={() => increment(item.id)}>Increment</button>
    //         </li>
    //       );
    //     })}
    //   </ul> */}

    //   {/* <div className="form">
    //     <h2>Form Example</h2> */}

    //     {/* Text input */}
    //     {/* <div className="text">
    //       <label htmlFor="text">Text: </label>
    //       <input
    //         type="text"
    //         id="text"
    //         name="text"
    //         style={{ width: "300px" }}
    //         value={text}
    //         onChange={inputText}
    //       />
    //     </div> */}

    //     {/* Checkbox */}
    //     {/* <div className="checkBox">
    //       <label>
    //         <input
    //           type="checkbox"
    //           id="checkbox"
    //           checked={check}
    //           onChange={tickCheck}
    //         />
    //         Checkbox
    //       </label>
    //     </div> */}

    //     {/* Radio */}
    //     {/* <div className="radio">
    //       <label>Radio: </label>
    //       <div style={{ display: "flex", gap: "15px", marginTop: "4px" }}>
    //         <label>
    //           <input
    //             type="radio"
    //             id="option1"
    //             value="Option 1"
    //             name="option"
    //             checked={radio === "Option 1"}
    //             onChange={tickRadioCheck}
    //           />
    //           Option 1
    //         </label>
    //         <label>
    //           <input
    //             type="radio"
    //             id="option2"
    //             value="Option 2"
    //             name="option"
    //             checked={radio === "Option 2"}
    //             onChange={tickRadioCheck}
    //           />
    //           Option 2
    //         </label>
    //       </div>
    //     </div> */}

    //     {/* Select */}
    //     {/* <div className="select">
    //       <label htmlFor="optionSelect">Select: </label>
    //       <select
    //         id="optionSelect"
    //         style={{ width: "300px" }}
    //         value={select}
    //         onChange={selectOption}
    //       >
    //         <option value="default">---Choose an option---</option>
    //         <option value="Option 1">Option 1</option>
    //         <option value="Option 2">Option 2</option>
    //       </select>
    //     </div> */}

    //     {/* Form Data Output */}
    //     {/* <div className="form-data">
    //       <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
    //         Form Data
    //       </h3>
    //       <p>Text: {text}</p>
    //       <p>Checkbox: {check ? "Checked" : "Unchecked"}</p>
    //       <p>Radio: {radio}</p>
    //       <p>Select: {select !== "default" ? select : "default"}</p>
    //     </div> */}
    //   </div>

    // <div
    //   className="layout"
    //   style={{
    //     color: "black",
    //     fontSize: "25px",
    //     fontWeight: "bold",
    //     backgroundColor: color,
    //     width: "100vw",
    //     height: "100vh",
    //   }}
    // >
    //   <h1 style={{ marginBottom: "30px" }}>Color picker</h1>
    //   <div
    //     className="color-set"
    //     style={{ display: "flex", alignItems: "center" }}
    //   >
    //     {listColor.map((color, index) => {
    //       return (
    //         <div
    //           key={index}
    //           style={{
    //             width: "50px",
    //             height: "50px",
    //             border: "2px solid white",
    //             backgroundColor: color,
    //           }}
    //           onClick={() => changeColor(color)}
    //         ></div>
    //       );
    //     })}
    //   </div>

    //   <div className="custom-color" style={{ marginTop: "30px" }}>
    //     <input
    //       id="color-board"
    //       type="color"
    //       onChange={changeCustomColor}
    //     ></input>
    //   </div>
    // </div>

    // <div>
    //   <h1>UseEffect Hook</h1>
    //   <button onClick={incrementCount}>Increment</button>
    //   <button onClick={incrementAnotherValue}>Increment another value</button>
    // </div>

    // <div>
    //   <ParentComponent />
    // </div>

    // <div>
    //   <DigitalClock />
    // </div>

    // <div>
    //   <h1>Increment</h1>
    //   <p>State Count: {stateCount}</p>
    //   <button onClick={incrementStateCount}>Increment State Count</button>
    //   <br />
    //   <p>Count: {refCount.current}</p>
    //   <button onClick={incrementRefCount}>Increment Ref Count</button>
    // </div>

    // <PriceTracker />

    // Focus() in useRef is used to put cursor in the input field
    // without having to click on the input field

    <div>
      <input type="text" ref={inputRef} placeholder="Focus me" />
      <button onClick={focusInput}>Focus</button>
      <button onClick={resetFocus}>Reset focus</button>
    </div>
  );
}

export default App;
