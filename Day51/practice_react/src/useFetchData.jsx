import axios from "axios";
import { useEffect, useState } from "react";

function useFetchData(url, method) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    function handleHttpError(response) {
        if (!response.ok) {
            throw new Error(`Http error! with status ${response.status}: ${response.statusText}`);
        }

        return response;
    }

    function fetchByPromise(requestUrl) {
        return new Promise((resolve, reject) => {
            fetch(requestUrl)
                .then(handleHttpError)
                .then((response) => response.json())
                .then((result) => resolve(result))
                .catch((requestError) => reject(requestError));
        });
    }

    async function fetchByFetch(requestUrl) {
        const response = await fetch(requestUrl);

        handleHttpError(response);

        return response.json();
    }

    async function fetchByAsyncAwait(requestUrl) {
        const response = await fetch(requestUrl);

        handleHttpError(response);

        const result = await response.json();
        return result;
    }

    async function fetchByAxios(requestUrl) {
        const response = await axios.get(requestUrl);
        return response.data;
    }

    useEffect(() => {
        let ignore = false;

        async function runRequest() {
            setLoading(true);
            setError(null);

            try {
                let responseData;

                switch (method) {
                    case "promise":
                        responseData = await fetchByPromise(url);
                        break;
                    case "fetch":
                        responseData = await fetchByFetch(url);
                        break;
                    case "async-await":
                        responseData = await fetchByAsyncAwait(url);
                        break;
                    case "axios":
                        responseData = await fetchByAxios(url);
                        break;
                    default:
                        throw new Error(`Unsupported method: ${method}`);
                }

                if (!ignore) {
                    setData(responseData);
                }
            } catch (requestError) {
                if (!ignore) {
                    setError(requestError.message);
                    
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        runRequest();

        return () => {
            ignore = true;
        }
    }

    , [url, method]);

    return { data, loading, error };
}

export default useFetchData;




