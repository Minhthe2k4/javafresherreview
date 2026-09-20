import "./App.css";
import { useState, useEffect } from "react";
import api from "./api/api";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [user, setUser] = useState([]);

  //UseEffect cannot return JSX
  useEffect(() => {
    // Solution 1: Using Promise
    // const promise = new Promise(async (resolve, reject) => {
    //   try {
    //     setLoading(true);
    //     const response = await fetch(
    //       "https://jsonplaceholder.typicode.com/todos",
    //     );
    //     if (!response.ok) {
    //       reject(new Error("Cannot fetch data"));
    //       return;
    //     }
    //     const data = await response.json();
    //     setLoading(false);
    //     resolve(data);
    //   } catch (error) {
    //     reject(error);
    //   }
    // });
    // promise
    //   .then((data) => setData(data)) //Resolve
    //   .catch((error) => console.log(error)); //Reject
    //Solution 2: Using fetch API
    // setLoading(true);
    // fetch("https://jsonplaceholder.typicode.com/todos")
    //   .then((response) => response.json())
    //   .then((data) => {
    //     setData(data);
    //     setLoading(false);
    //   })
    //   .catch((error) => {
    //     setError(error);
    //     setLoading(false);
    //   });
    //Solution 3: Using async/await
    // async function getData() {
    //   try {
    //     setLoading(true);
    //     const response = await fetch(
    //       "https://jsonplaceholder.typicode.com/todos",
    //     );
    //     if (!response.ok) {
    //       setError(`Http error! with status ${response.status}`);
    //       setLoading(false);
    //     }
    //     const userData = await response.json();
    //     setLoading(false);
    //     setData(userData);
    //   } catch (error) {
    //     setError(`Error when fetching data`);
    //     setLoading(false);
    //   }
    // }
    // getData();

    
    //Solution 4: Using Axios (Recommended)
    // setLoading(true);
    // Axios.get("https://jsonplaceholder.typicode.com/todos")
    //   .then((response) => {
    //     setLoading(false);
    //     setData(response.data);
    //   })
    //   .catch((error) => {
    //     setLoading(false);
    //     setError(error);
    //   })
    //   .finally(() => {
    //     console.log("Done");
    //   });
    // Still in Solution 4, If we want to use GET request for multiple endpoints simultaneously
    // => Use Axios.all([containg all GET requests])
    // setLoading(true);
    // Axios.all([
    //   Axios.get("https://jsonplaceholder.typicode.com/todos"),
    //   Axios.get("https://jsonplaceholder.typicode.com/users"),
    // ])
    // We need to have a way to handle the response from both seperately
    // => Use Axios.spread([containg all GET responses])
    // .then(
    //   Axios.spread((todosResponse, usersResponse) => {
    //     setLoading(false);
    //     setData(todosResponse.data);
    //     setUser(usersResponse.data);
    //   }),
    // )
    // .catch((error) => {
    //   setLoading(false);
    //   setError(error);
    // })
    // .finally(() => {
    //   console.log("Done");
    // });
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  //Still in Solution 4, we will deal with POST request
  const handleSubmit = (e) => {
    e.preventDefault();

    // stringify (cụ thể là JSON.stringify()) là một hàm dùng để chuyển đổi một đối tượng (Object)
    // hoặc mảng (Array) trong JavaScript thành một chuỗi (String) có định dạng JSON.
    const newPost = {
      title: "The lo HAUI",
      body: "6 mui",
      userId: "1",
    };

    //Syntax: axios.post(url, data, config)
    api
      .post("/posts", newPost)
      .then((response) => {
        console.log("New post added", response.data);
        alert("New post added");
        setData((prevData) => [...prevData, response.data]);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Interceptors: bộ chặn
  // Intercept: can thiệp
  //Interceptors are a thing with Axios which allows us to intercept requests and responses

  return (
    <>
      {/* <h1>List of todos</h1>
      {data.map((post) => {
        return (
          <div
            key={post.id}
            style={{
              border: "1px solid black",
              backgroundColor: "lightblue",
              color: "black",
              textAlign: "center",
            }}
          >
            <p> Book Id: {post.id}</p>
            <p> Title: {post.title}</p>
            <p> Status: {post.completed ? "Hoạt động" : "Bị khóa"}</p>
          </div>
        );
      })}

      <h1>List of users</h1>
      {user.map((user) => {
        return (
          <div
            key={user.id}
            style={{
              border: "1px solid black",
              backgroundColor: "lightblue",
              color: "black",
              textAlign: "center",
            }}
          >
            <p>User Id: {user.id}</p>
            <p>Name: {user.name}</p>
            <p>Username: {user.username}</p>
            <p>Email: {user.email}</p>
            <p>
              Address:
              <ul style={{ listStyleType: "none" }}>
                <li>Street: {user.address.street}</li>
                <li>Suite: {user.address.suite}</li>
                <li>City: {user.address.city}</li>
                <li>Zipcode: {user.address.zipcode}</li>
                <li>
                  Geo: {user.address.geo.lat}, {user.address.geo.lng}
                </li>
              </ul>
            </p>
            <p>Phone: {user.phone}</p>
            <p>Website: {user.website}</p>
            <p>Company name: {user.company.name}</p>
            <p>Company catchPhrase: {user.company.catchPhrase}</p>
            <p>Company bs: {user.company.bs}</p>
          </div>
        );
      })} */}

      <h1>API's in React</h1>
      <form onSubmit={handleSubmit}>
        <button type="submit">Add Post</button>
      </form>
    </>
  );
}

export default App;
