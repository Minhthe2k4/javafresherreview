import { useEffect, useState } from "react";



function UserFetch() {

    const [users, setUsers] = useState([]);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    //Dung fetch de lay du lieu tu API
    useEffect(() => {
            //Khong the dung try catch o day vi fetch la bat dong bo nen phai dung then de bat loi
            setLoading(true);

            fetch('https://jsonplaceholder.typicode.com/users')
            .then((response) => {
                return response.json();
            })

            .then((data) => {
                setLoading(false);
                setUsers(data);
            })

            .catch((error) => {
                setLoading(false);
                setError(error.message);
            })
    }, []);


    async function fetchData() {
        try {
            setLoading(true);
            const response = await fetch('https://jsonplaceholder.typicode.com/posts');

            if(!response.ok) {
                setError( `Http error! with status ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            setPosts(data);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);



    if (loading) {
        return <h1>Đang tải dữ liệu ....</h1>
    }

    if (error != null) {
        return <h1>{error?.message ?? String(error)}</h1>
    }

    return (
        <>
            <h2>Danh sách người dùng</h2>
            
            {
                
                users.map((user) => (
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
                ))
                
            }
            
      
            <h2>Danh sách bài viết</h2>
            {
                posts.map((post) => (
                    <ul key={post.id}>
                        <li>Title: {post.title}</li>
                        <li>Body: {post.body}</li>
                    </ul>
                ))
            }
        </>
    );
}

export default UserFetch;