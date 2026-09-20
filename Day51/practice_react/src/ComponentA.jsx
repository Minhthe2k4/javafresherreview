import useFetchData from './useFetchData'

function ComponentA() {
    const { data: users, loading, error } = useFetchData("https://jsonplaceholder.typicode.com/users", "promise");

    if (loading) {
        return <h2>Đang tải danh sách người dùng...</h2>;
    }

    if (error != null) {
        return <h2>{error?.message ?? String(error)}</h2>;
    }

    return(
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
            
        </>
    );
}

export default ComponentA;