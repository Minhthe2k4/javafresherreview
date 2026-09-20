import useFetchData from "./useFetchData";

function ComponentB() {
    const { data: posts, loading, error } = useFetchData("https://jsonplaceholder.typicode.com/posts", "axios");

    if (loading) {
        return <h2>Đang tải danh sách bài viết...</h2>;
    }

    if (error != null) {
        return <h2>{error?.message ?? String(error)}</h2>;
    }

    return(
     <>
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

export default ComponentB