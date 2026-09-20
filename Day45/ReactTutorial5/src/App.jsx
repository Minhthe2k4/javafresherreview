import "./App.css";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

function App() {
  //Use basic form
  // const [formData, setFormData] = useState({
  //   name: "",
  //   email: "",
  // });

  // const [errors, setErrors] = useState({});
  // const [isSubmitted, setIsSubmitted] = useState(false);

  // const validate = () => {
  //   const newErrors = {};

  //   if (!formData.name.trim()) {
  //     newErrors.name = "Name is required";
  //     //newErrors.name: key
  //     //"Name is required": value
  //   }
  //   if (!formData.email.trim()) {
  //     newErrors.email = "Email is required";
  //   }

  //   return newErrors;
  // };

  // const handleChange = (e) => {
  //   const { name, value, checked, type } = e.target;
  //   //console.log(e.target.value);

  //   setFormData((prevFormData) => ({
  //     ...prevFormData,
  //     [name]: type === "checkbox" ? checked : value,
  //   }));

  //   //K[key]: name: e.target.name
  //   if (errors[name]) {
  //     const newErrors = { ...errors };
  //     delete newErrors[name];
  //     setErrors(newErrors);
  //   }
  // };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   const validationErrors = validate();

  //   //Count the number of errors available in the obj containing error (validationError is normally an obj)
  //   if (Object.keys(validationErrors).length > 0) {
  //     setErrors(validationErrors);
  //     setIsSubmitted(false);
  //   } else {
  //     setErrors({});
  //     setIsSubmitted(true);
  //   }
  // };

  //register: to register the details you want react hook form to handle(to manage the validation ....)
  //handleSubmit: to handle the submission

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    //change the mode
    mode: "onChange",
  });
  //register: used to register the input field
  //handleSubmit: used to set submit for the form
  //watch: is used to keep track of what's happening with the input field and what value is coming in
  //formState: {errors}: used to contain errors
  //reset: used to reset the form

  // When using React Hook Form, it doesn't cause re-render when the user types in the input field
  // It only causes re-render when the user submits the form

  //To watch a specific field
  //console.log(watch("email"))

  //To watch all the fields
  // console.log(watch())

  // const watchedName = watch("name");

  // useEffect(() => {
  //   console.log("Name ", watchedName);
  // }, [watchedName]);

  const onSubmit = (data) => {
    //JSON.stringify(value, replacer, space): used to convert the object into a JSON string
    //replacer: function or array used to filter/alter attributes
    //space: the number of space or string used to insert at the beginning of each line for readability
    alert(JSON.stringify(data));
  };

  //Create custom validation
  const validateName = (value) => {
    if (value === "admin") {
      return "Admin is not allowed";
    }
    return true;
  };

  const existingUsernames = ["admin", "user123", "john"];

  const checkIfUsernameExist = async (username) => {
    //Simulate an API call
    await new Promise((resolve) => {
      setTimeout(resolve, 1000);
    });
    return existingUsernames.includes(username);
  };

  return (
    //Use basic form
    // <div>
    //   <h1>Form in React</h1>

    //   <form onSubmit={handleSubmit}>
    //     <label>
    //       Name:
    //       <input
    //         type="text"
    //         id="name"
    //         name="name"
    //         value={formData.name}
    //         onChange={handleChange}
    //       />
    //       {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
    //     </label>
    //     <br />

    //     <label>
    //       Email:
    //       <input
    //         type="text"
    //         id="email"
    //         name="email"
    //         value={formData.email}
    //         onChange={handleChange}
    //       />
    //       {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
    //     </label>
    //     <br />

    //     <button type="submit">Send</button>
    //     {isSubmitted === true && (
    //       <p style={{ color: "green" }}>Sign up successfully</p>
    //     )}
    //   </form>
    // </div>

    // Use React Hook Form
    // <div>
    //   <h1>Form in React</h1>

    //   <form onSubmit={handleSubmit(onSubmit)}>
    //     <label>
    //       Name:
    //       {/* required: true: used to make the field required */}
    //       {/* List of validation rules supported:
    //                             required
    //                             min
    //                             max
    //                             minLength
    //                             maxLength
    //                             pattern
    //                             validate
    //       */}
    //       {/* Using default message */}
    //       {/* <input {...register("name", { required: true })} /> */}

    //       {/* Using custom message */}
    //       <input
    //         {...register("name", {
    //           required: "Name is required",
    //           minLength: {
    //             value: 3,
    //             message: "Name must be at least 3 characters",
    //           },
    //         })}
    //       />
    //       {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
    //     </label>
    //     <br />

    //     <label>
    //       Email:
    //       <input {...register("email")} />
    //     </label>
    //     <br />

    //     <button type="submit">Send</button>
    //     <button type="reset" onClick={() => reset()}>
    //       Reset
    //     </button>
    //   </form>
    // </div>

    //There are some situations when we want to custom our validations that don't exist in the standard validation of React Hook Form
    //=> Use validate
    <div>
      <h1>Form in React</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <label>
          Name:
          <input
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 3,
                message: "Name must be at least 3 characters",
              },

              //We can create multiple validation rules
              validate: {
                notAdmin: (value) => validateName(value),
                isNotNumber: (value) =>
                  isNaN(value) || "Name must not be a number",
                checkUsername: async (value) => {
                  const existByUsername = await checkIfUsernameExist(value);
                  // If we don't add !, the React Hook Form library will understand that the validation is passed
                  // But we want to show the error message when the username already exists
                  return !existByUsername || "Username already exists";
                },
              },
            })}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
        </label>
        <br />

        <label>
          Email:
          <input
            {...register("email", {
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Invalid email address",
              },
            })}
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}
        </label>
        <br />

        <label>
          Password:
          <input
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
          />
          {errors.password && (
            <p style={{ color: "red" }}>{errors.password.message}</p>
          )}
        </label>
        <br />

        <label>
          Confirm password:
          <input
            {...register("confirmPassword", {
              required: "Confirm password is required",
              validate: {
                matchPassword: (value) =>
                  value === watch("password") || "Passwords do not match",
              },
            })}
          />
          {errors.confirmPassword && (
            <p style={{ color: "red" }}>{errors.confirmPassword.message}</p>
          )}
        </label>
        <br />

        <button type="submit">Send</button>
        <button type="reset" onClick={() => reset()}>
          Reset
        </button>
      </form>
    </div>
  );
}

export default App;
