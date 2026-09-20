import PropTypes from "prop-types";

function UserGreeting({ isLoggedIn = false, username = "Guest" }) {

    // if (props.isLoggedIn) {
    //     return <h2>Welcome to {props.username}</h2>;
    // } else {
    //     return <h2>Please log in to continue</h2>;
    // }

    //defautltProps is eleminated from React19 
    //Instead, we can use parameter default values
    //Example: function UserGreeting({isLoggedIn = false, username = "Guest"})



    return (isLoggedIn ? <h2 className="welcome-message">Welcome to {username}</h2> :
        <h2 className="login-message">Please log in to continue</h2>);

}

UserGreeting.propTypes = {
    isLoggedIn: PropTypes.bool,
    username: PropTypes.string
}



export default UserGreeting;