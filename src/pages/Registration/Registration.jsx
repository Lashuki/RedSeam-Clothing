
import './Registration.css';
import coverPng from '../../assets/cover.png';
import uploadPng from "../../assets/upload_photo.png";
import view from '../../assets/view.svg';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { set, useForm } from 'react-hook-form';
import { useState } from 'react';
import { registerUser } from '../../services/reg';
import { Link, useNavigate } from 'react-router-dom';



export const Registration = () => {

    const [showPassword, setShowPassword] = useState(false);
    const [serverErrorUsername, setServerErrorUsername] = useState('');
    const [serverErrorEmail, setServerErrorEmail] = useState('');
    const [serverErrorPassword, setServerErrorPassword] = useState('');

    const navigate = useNavigate()

//////////////////// ვფიქრობ რომ აქ yup ზედმეტია ////////////////

    const valid = yup.object().shape({

        // email: yup.string(),
        // username: yup.string(),
        // password: yup.string(),
        // password_confirmation: yup.string(),
    });


    const { register, handleSubmit,formState: { errors } } = useForm({
            resolver: yupResolver(valid)
            // mode: 'onSubmit'

        });

    const onSubmited = async (data) => {
        try {
            setServerErrorUsername('');
            setServerErrorEmail('');
            setServerErrorPassword('');
            const respo = await registerUser(data);

            if(respo?.token){
            localStorage.setItem("authorToken", respo.token);
            navigate("/");
            console.log("Registration successful:", respo);
            }
            

        } catch (error) {
            setServerErrorUsername(error?.errors?.username);
            setServerErrorEmail(error?.errors?.email)
            setServerErrorPassword(error?.errors?.password)

        }
    }




    return (
        <div className="Registration">
            <img className='Cover_png' src={coverPng} alt="" />
            <div className="Registration_right">
                <p className="Registration_title">Registration</p>

                <div className="Photo_guide">
                    <img src={uploadPng} alt="" />
                    <a href="">upload new</a>
                    <a href="">Remove</a>
                </div>
                <form
                    onSubmit={handleSubmit(onSubmited)}
                    action=""
                    className='My_form'>
                    <div className='input_data_container'>
                        <input className='Input_data'
                            type="text"
                            placeholder='Username'
                            {...register('username')}
                        />
                        {serverErrorUsername && <p className="Server_error">{serverErrorUsername}</p>}
                    </div>
                    <div className='input_data_container'>

                        <input className='Input_data'
                            type="email"
                            placeholder='Email'
                            {...register('email')}
                        />
                        {serverErrorEmail && <p className="Server_error">{serverErrorEmail}</p>}
                    </div>
                    <div className='Password_input'>

                        <input className='Input_data'
                            type={showPassword ? "text" : "password"}
                            placeholder='Password'
                            {...register('password')}
                        />
                        {serverErrorPassword && <p className="Server_error">{serverErrorPassword}</p>}
                        <img
                            className='View'
                            src={view}
                            alt=""
                            onClick={() => setShowPassword(!showPassword)} />
                    </div>
                    <div className='Password_input'>

                        <input className='Input_data'
                            type={showPassword ? "text" : "password"}
                            placeholder='Confirm Password'
                            {...register('password_confirmation')}
                        />
                        {serverErrorPassword && <p className="Server_error">{serverErrorPassword}</p>}
                        <img className='View'
                            src={view}
                            alt=""
                            onClick={() => setShowPassword(!showPassword)} />
                    </div>
                    <div className='Submit_flex'>
                        <button type="submit" className='Submit_register'>Register</button>
                        <div className='Already_flex'>
                            <p className='Already_member'>Already member?</p>
                            <Link className='Already_login' to={"/login"}>Log in</Link>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}