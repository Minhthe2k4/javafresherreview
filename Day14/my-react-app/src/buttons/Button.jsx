import styles from "./Button.module.css"

//Module CSS: Create a folder containing .jsx file and style .css file => Import by using {}: import style from './buttons/Button.module.css'
function Button() {

    //Want to use Inline CSS => create a object
    // const style = {
    //     marginTop: "20px",
    //     padding: "10px",
    //     borderRadius: "5px",
    //     border: "none",
    //     backgroundColor: "blue",
    //     color: "white",
    //     fontSize: "1em",
    //     fontWeight: "bold",
    //     display: "block",
    //     cursor: "pointer",
    // }

    // return (
    //     <button style={style}>Click me</button>
    // );

    // return (
    //     <button className={styles.btn}>Click me</button>
    // );

    // const handClick = () => {
    //     console.log("Ouch");
    // }

    //When you want to pass a paremeter
    // const handerClick2 = function (name) {
    //     console.log(`${name} stop clicking me, fuck you!`)
    // }

    // let count = 0;
    // const handerClick3 = function (name) {
    //     if (count < 3) {
    //         count++;
    //         console.log(`${name} has clicked ${count} times`)
    //     } else {
    //         console.log(`${name} has clicked too many times, please stop`)
    //     }
    // }


    //Event object => a object that contains information about the event
    //               e.g., target, type, clientX, clientY, etc.
    //In this case, event.target is related to the button
    //Change the text of button once clicked
    const handerClick4 = (event) => {
        event.target.textContent = "Ouch";
    }

    return (
        // <button className={styles.btn} onClick={handClick}>Click me</button>
        // Use arrow function on onClick if function has paremeters
        // Because if you don't use arrow function, it will call the function immediately when rendering and return "undefined"
        // In javascript, when you write () after a function, it will execute the function immediately
        // To prevent this, we use arrow function to pass the function as a callback to onClick
        // <button className={styles.btn} onClick={() => handerClick2("Bro")}>Click me</button>
        // 
        <button className={styles.btn} onClick={(e) => handerClick4(e)}>Click me</button>
        //There are some other types of click: onDoubleClick....
    );
}

export default Button;