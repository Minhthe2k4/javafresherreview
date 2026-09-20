import axios from "axios";
import { useEffect, useState, useRef } from "react";

function ConcurrentRequestEx2() {
    const [users, setUsers] = useState([]);
    const [todos, setTodos] = useState([]);
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    

    const ignore = useRef(false);


    function fetchData() {
        setLoading(true);
        setError(null);

        axios.all([
            axios.get('https://jsonplaceholder.typicode.com/users'),
            axios.get('https://jsonplaceholder.typicode.com/todos'),
            axios.get('https://jsonplaceholder.typicode.com/albums')    
        ])
        .then(axios.spread((usersResponse, todosResponse, albumsResponse) => {
            if (!ignore.current) {
                setUsers(usersResponse.data);
                setTodos(todosResponse.data);
                setAlbums(albumsResponse.data);
                
            }
        }))
        .catch((requestError) => {
            if (!ignore.current) {
                setError(requestError.message);
            }})
        .finally(() => {
            if (!ignore.current) {
                setLoading(false);
            }
        });
    }

    useEffect(() => {
        ignore.current = false;

        fetchData();

        return () => {
            ignore.current = true;
        };
    }, []);

    const countToDosByUserId = (userId) => {
        return todos.filter(todo => todo.userId === userId).length;
    }

    const countAlbumsByUserId = (userId) => {
        return albums.filter(album => album.userId === userId).length;
    }

    return (
        <>
            {loading && <h2>Loading...</h2>}

            {error != null && <h2>{error?.message ?? String(error)}</h2>}

            <h2>List of users</h2>
            {
                users.map((user) => (
                    <ul key={user.id}>
                        <li>Name: {user.name}</li>
                        <li>Number of todos: {countToDosByUserId(user.id)}</li>
                        <li>Number of albums: {countAlbumsByUserId(user.id)}</li>
                    </ul>
                ))
            }
        </>
    );

}

export default ConcurrentRequestEx2;