import {useState, useEffect, useRef} from 'react'

function ConcurrentRequestEx3 ({urls = []}) {

    const [successes, setSuccesses] = useState([]); // { url, data }
    const [failures, setFailures] = useState([]); // { url, reason }
    const [loading, setIsLoading] = useState(false);

    const ignore = useRef(false);


    async function fetchData(...urls, ignore) {
        const targets = urls;

        const requestPromises = targets.map((url) => fetch(url)
            .then((response) => {
                if (!response.ok) {
                    return Promise.reject(new Error(`Http error! with status ${response.status}: ${response.statusText}`));
                }
                return response.json();
            }))

        console.debug('fetchData start', targets);
        setIsLoading(true);

        // allSettled returns array of {status, value|reason}
        return Promise.allSettled(requestPromises)
        .then((results) => {
            console.debug('fetchData results', results);
            results.forEach((result, index) => {
                const currentUrl = targets[index];
                if (result.status === "fulfilled") {
                    if(!ignore.current) {
                        // remove from failures if present
                        setFailures(prev => prev.filter(f => f.url !== currentUrl));
                        // add to successes if not already
                        setSuccesses(prev => {
                            if (!prev.find(p => p.url === currentUrl)) {
                                return [...prev, { url: currentUrl, data: result.value }];
                            }
                            return prev;
                        });
                    }
                } else if (result.status === "rejected") {
                    if(!ignore.current) {
                        setSuccesses(prev => prev.filter(s => s.url !== currentUrl));
                        setFailures(prev => {
                            if (!prev.find(f => f.url === currentUrl)) {
                                return [...prev, { url: currentUrl, reason: result.reason }];
                            }
                            return prev;
                        });
                    }
                }
            })
        })
        .finally(() => {
            console.debug('fetchData finally, ignore:', ignore.current);
            setIsLoading(false);
        })

    }



    useEffect(() => {
        ignore.current = false;

        fetchData(...urls, ignore);

        return () => {
            ignore.current = true;
        }
    }, [urls])

    if(loading) {
        return <h2>Đang tải dữ liệu...</h2>
    }


    return(
    <>
        <h2>Danh sach cac endpoint thanh cong</h2>
        {
            successes.map((s, index) => (
                <ul key={index}>
                    <li>URL: {s.url}</li>
                    <li>Data: {JSON.stringify(s.data)}</li>
                </ul>
            ))
        }

        <h2>Danh sach cac endpoint bi loi</h2>
        {
            failures.map((f, index) => (
                <ul key={index}>
                    <li>URL: {f.url}</li>
                    {/* f.reason?.message: Nó kiểm tra xem thuộc tính f.reason có tồn tại hay không (khác null và undefined). */}
                    {/* left ?? right: Đây là toán tử kiểm tra giá trị null/undefined bên trái. */}
                    <li>Error: {f.reason?.message ?? String(f.reason)}</li>
                    <button onClick={() => fetchData(f.url)}>Thu lai</button>
                </ul>
            ))
        }
    </>
    );

}

export default ConcurrentRequestEx3;