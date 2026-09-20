import { useState } from "react";

function ToDoList() {

    const [tasks, setTasks] = useState(["Eat breakfast", "Do homework", "Go to gym"]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event) {
        setNewTask(event.target.value)
    }

    function addTask() {
        setTasks(prevTasks => [...prevTasks, newTask])
        setNewTask("");
    }
    function deleteTask(index) {
        setTasks(prevTasks => prevTasks.filter((_, i) => i !== index));
    }

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    return (
        <div className="to-do-list">
            <h1>To-do-list</h1>
            <div className="input-container">
                <input className="text-input" type="text" placeholder="Enter your task" value={newTask} onChange={handleInputChange} />
                <button className="add-button" onClick={addTask}>Add</button>
            </div>

            <ol>
                {
                    tasks.map((task, index) => (
                        <li key={index}>
                            <span className="text">{task}</span>
                            <div className="action-buttons">
                                <button className="delete-button" onClick={() => deleteTask(index)}>Delete</button>
                                <button className="move-button" onClick={() => moveTaskUp(index)}>Up</button>
                                <button className="move-button" onClick={() => moveTaskDown(index)}>Down</button>
                            </div>
                        </li>
                    ))
                }
            </ol>
        </div>
    );
}

export default ToDoList;