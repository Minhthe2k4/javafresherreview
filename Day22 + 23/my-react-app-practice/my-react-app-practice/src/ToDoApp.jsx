import { useState } from "react";

function ToDoApp() {

    const [tasks, setTasks] = useState([]);

    const addTask = () => {
        let newTask = document.getElementById("taskName").value;
        setTasks(prevTask => ([...prevTask, newTask]))
    }

    const deleteTask = (index) => {
        setTasks(prevTask => prevTask.filter((_, i) => i != index))
    }



    return (
        <>
            <label htmlFor="taskName">Ten cong viec</label>
            <input type="text" id="taskName"></input>
            <button onClick={addTask} >Them cong viec</button>

            <p>Danh sach cong viec</p>
            <ul>
                {
                    tasks.map((task, index) => (
                        <li key={index}>
                            {task}
                            <button onClick={() => deleteTask(index)}>Xoa</button>
                        </li>
                    ))
                }
            </ul>
        </>
    );
}

export default ToDoApp