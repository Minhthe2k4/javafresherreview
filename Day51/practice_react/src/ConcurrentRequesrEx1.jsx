import axios from "axios";
import { useEffect, useState, useRef } from "react";

function ConcurrentRequestEx1() {

    const [users, setUsers] = useState([]);
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const ignore = useRef(false);


function fetchData(ignore) {
        setLoading(true);
        setError(null);

        axios.all([
            axios.get('https://jsonplaceholder.typicode.com/users'),
            axios.get('https://jsonplaceholder.typicode.com/todos')
        ])
        .then(axios.spread((usersResponse, todosResponse) => {
            if (!ignore.current) {
                setUsers(usersResponse.data);
                setTodos(todosResponse.data);
            }
        }))
        .catch((requestError) => {
            if (!ignore.current) {
                setError(requestError.message);
            }
        })
        .finally(() => {
            if (!ignore.current) {
                setLoading(false);
            }
        });
    }

    useEffect(() => {
        ignore.current = false;
        
        fetchData(ignore);

        return () => {
            ignore.current = true;
        };
    }, []);


    return(
        <div>
            <h2>Users</h2>
            {users.map(user => (
                <ul key={user.id}>
                    <li>Name: {user.name}</li>
                    <li>Username: {user.username}</li>
                    <li>Email: {user.email}</li>
                    <li>
                    Address:
                    <ul>
                        <li>Street: {user.address.street}</li>
                        <li>Suite: {user.address.suite}</li>
                        <li>City: {user.address.city}</li>
                        <li>Zipcode: {user.address.zipcode}</li>
                        <li>Geo: {user.address.geo.lat}, {user.address.geo.lng}</li>
                    </ul>
                </li>
                    </ul>
            ))}

            <h2>Todos</h2>
            <ul>
                {todos.map(todo => (
                    <li key={todo.id}>
                        <span>{todo.title}</span>
                        <span> - Completed: {todo.completed ? 'Yes' : 'No'}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default ConcurrentRequestEx1