import axios from "axios";

// Applying request
// Axios.interceptors.request.use((request) => {
//   console.log("Starting request");
//   return request;
// });

// The interceptors will be called first whenever the response is received
// and then the data is processed by then
// Axios.interceptors.response.use((response) => {
//   console.log(`Response`, response);
//   return response;
// });


//This config will help to create a custom instance of axios
//So that we don't need to repeat the same config for every request
const api = axios.create({
  baseURL: `https://jsonplaceholder.typicode.com`,
  headers: {
    //We shouln't put this auth here because token is not static
    // Authorization: "Bearer <TOKEN>",
    "Content-Type": "application/json",
  },
});


// Applying request: Help to intercept/block sending request to(auto-attach token for authorization/configure general headers/open loading indicator: communicating with UI to inform about starting loading....)
// It always returns a Promise
api.interceptors.request.use(
(config) => {
    const token = localStorage.getItem("token")

    if(token) {
        config.headers.Authorization =  `Bearer ${token}`
    }

    return Promise.resolve(config);
},
(error) => {
    console.error('Request Error', error);
    return Promise.reject(error); //It forces to use Promise to inform to try/catch
}
);


//Applying response: 
api.interceptors.response.use(
    (response) => {
        return response;    
    },
    (error) => {
        if(error.response && error.response.status === 401) {
            console.error('Unauthorized')
        }

    if(error.response && error.response.status === 500) {
        console.error('Internal server error')
    }
    return Promise.reject(error);
}
)



// The interceptors will be called first whenever the response is received
// and then the data is processed by then
// Specifically, It will help to intercept/block responding response to
// (handle global errors - we can integrate codes to handle/close loading indicator: 
// communicating with UI to inform about finishing loading..../formatting response data....)
api.interceptors.response.use((response) => {
  console.log(`Response`, response);
  return response;
});


export default api;
