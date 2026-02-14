import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/layouts/AuthLayout';
import Input from '../components/inputs/Input';
import ProfilePhotoSelector from '../components/inputs/ProfilePhotoSelector';
import { API_PATHS } from '../utils/apiPaths';
import axiosInstance from '../utils/axiosinstance';
import { UserContext } from '../context/userContext';
import uploadImage from '../utils/uploadImage';

export default function Register() {

    const [profilepic, setProfilepic] = useState(null);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const { updateUser } = useContext(UserContext);

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!fullName || !password) {
            setError("Please fill in all fields");
            return;
        }

        //check if password is at least 8 characters long
        if (password.length < 8) {
            setError("Password must be at least 8 characters long");
            return;
        }

        if (!validateEmail(email)) {
            setError("Please enter a valid email address");
            return;
        }

        let profileImageUrl = "";
        setError("");

        //Signup api call
        try {
            //upload image if present
            if (profilepic) {
                const imgUploadRes = await uploadImage(profilepic);
                profileImageUrl = imgUploadRes.imageUrl || "";
            }

            const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
                fullName,
                email,
                password,
                profileImageUrl
            });
            const { token, user } = response.data;
            if (token) {
                localStorage.setItem("token", token);
                updateUser(user);
                navigate("/dashboard");
            }
        } catch (error) {
            if (error.response && error.response.data.message) {
                setError(error.response.data.message);
            } else {
                setError("An error occurred. Please try again later.");
            }
        }
    }

    return (
        <AuthLayout>
            <div className='lg:w-[100%] h-auto md:h-full mt-10 md:mt-0 flex flex-col justify-center'>
                <h3 className='text-xl font-semibold text-black'>Create an Account</h3>
                <p className='text-xs text-slate-700 mt-[5px] mb-6'>
                    Join us today by entering your details below.
                </p>
                <form onSubmit={handleSubmit}>
                    <ProfilePhotoSelector image={profilepic} setImage={setProfilepic} />
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <Input
                            type="text"
                            placeholder="John Doe"
                            value={fullName}
                            onChange={({ target }) => setFullName(target.value)}
                            label="Full Name"
                        />
                        <Input
                            type="text"
                            name="email"
                            placeholder="abc@gmail.com"
                            value={FormData.email}
                            onChange={({ target }) => setEmail(target.value)}
                            label="Email Address"
                        />
                        <div className='col-span-2'>
                            <Input
                                type="password"
                                placeholder="Min 8 characters"
                                name="password"
                                value={FormData.password}
                                onChange={({ target }) => setPassword(target.value)}
                                label="Password"
                            />
                        </div>
                    </div>
                    {error && <p className='text-red-500 text-xs pb-2.5'>{error}</p>}
                    <button type='submit' className='btn-primary'>SIGN UP</button>
                    <p className='text-[13px] text-slate-800 mt-3'>
                        Already have an account? {" "}
                        <Link className='font-medium text-primary underline' to="/login">Login</Link>
                    </p>

                </form>
            </div>
        </AuthLayout>
    )
}