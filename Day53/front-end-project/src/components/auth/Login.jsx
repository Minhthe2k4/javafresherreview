import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineLogin } from "react-icons/ai";
import InputField from "../shared/InputField";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { authenticateSignInUser } from "../../store/actions";
import Spinner from "../shared/Spinner";

const Login = () => {

    const navigate = useNavigate();

    const dispatch = useDispatch();

    const [loader, setLoader] = useState(false);

    const { register, handleSubmit, reset, formState: { errors } } = useForm({mode: "onChange"});


    const loginHandler = async (data) => {
        dispatch(authenticateSignInUser(data, toast, reset, navigate, setLoader));
        console.log("Login click");
    }

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-100">
            <form 
                onSubmit={handleSubmit(loginHandler)}
                className="sm:w-[450px] w-[360px] shadow-custom py-8 sm:px-8 px-4 rounded-md"
            >
                <div className="flex flex-col items-center justify-center space-y-4">
                    <AiOutlineLogin className="text-slate-800 text-5xl" />
                    <h1 className="text-2xl font-bold text-slate-800 text-center font-montserrat lg:text-3xl">Login here</h1>
                </div>

            <hr className="my-4 text-black" />

            <div className="flex flex-col gap-4 items-center">
                <InputField label="Username" required id="username" type="text" placeholder="Enter your username" register={register} errors={errors} message="Username is required" />
                <InputField label="Password" required id="password" type="password" placeholder="Enter your password" register={register} errors={errors} message="Password is required" />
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
                            <>Login</>
                        )
                    }
                </button>

                <p className="text-sm text-gray-600">
                    Don't have an account? <Link to="/register" className="text-blue-500 hover:underline">Register here</Link>
                </p>
            </div>

            </form>

        </div>
    );
}

export default Login;