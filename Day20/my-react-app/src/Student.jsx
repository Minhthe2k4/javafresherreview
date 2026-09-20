import PropTypes from 'prop-types';

// Dùng destructuring và tham số mặc định (default parameters) thay cho defaultProps
function Student({ name = "Guest", age = 0, isStudent = false }) {

    return (
        <>
            <div className="student">
                <p>Age: {age}</p>
                <p>Name: {name}</p>

                {
                    /*
                    use teninary conditional operator to check if the student is a student

                    syntax:
                        condition ? expressionIfTrue : expressionIfFalse
                    */
                }

                <p>Is Student: {isStudent ? "Yes" : "No"}</p>
            </div>
        </>
    );
}

// propTypes vẫn để ở bên ngoài hàm
Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool
}

export default Student;