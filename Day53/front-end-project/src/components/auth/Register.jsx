import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaUserPlus } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import InputField from "../shared/InputField";
import toast from "react-hot-toast";
import { authenticateSignUpUser } from "../../store/actions";
import Spinner from "../shared/Spinner";

const Register = () => {

    const navigate = useNavigate();

    const dispatch = useDispatch();

    const [loader, setLoader] = useState(false);

    const { register, handleSubmit, reset, formState: { errors } } = useForm({mode: "onChange"});


    const registerHandler = async (data) => {
        dispatch(authenticateSignUpUser(data, toast, reset, navigate, setLoader));
        console.log("Register click");
    }

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-100">
            <form 
                onSubmit={handleSubmit(registerHandler)}
                className="sm:w-[450px] w-[360px] shadow-custom py-8 sm:px-8 px-4 rounded-md"
            >
                <div className="flex flex-col items-center justify-center space-y-4">
                    <FaUserPlus className="text-slate-800 text-5xl" />
                    <h1 className="text-2xl font-bold text-slate-800 text-center font-montserrat lg:text-3xl">Register here</h1>
                </div>

            <hr className="my-4 text-black" />

            <div className="flex flex-col gap-4 items-center">
                <InputField label="Username" required id="username" type="text" placeholder="Enter your username" register={register} errors={errors} message="Username is required" />
                <InputField label="Email" required id="email" type="email" placeholder="Enter your email" register={register} errors={errors} message="Email is required" />
                <InputField label="Password" min={6} required id="password" type="password" placeholder="Enter your password" register={register} errors={errors} message="Password is required" />
                <button 
                    disabled = {loader} type="submit" 
                    className="bg-button-gradient text-white py-2 rounded-md hover:bg-button-gradient-hover cursor-pointer transition-all duration-300 w-full"
                >
                    {
                        loader ? (
                            <div className="flex items-center justify-center">
                                <Spinner /> 
                                <span className="ml-2">Loading...</span>
                            </div>
                        ) : (
                            <>Register</>
                        )
                    }
                </button>

                <p className="text-sm text-gray-600">
                    Already have an account? <Link to="/login" className="text-blue-500 hover:underline">Login here</Link>
                </p>
            </div>

            </form>

        </div>
    );
}

export default Register;