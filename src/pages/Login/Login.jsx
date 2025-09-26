
import './Login.css';
import coverPng from '../../assets/cover.png';
import view from '../../assets/view.svg';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../services/auth';



export const Login = () => {

    const [showPassword, setShowPassword] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [unauthenticated, setUnauthenticated] = useState('')
    const navigate = useNavigate()

    //////////////////// ვფიქრობ რომ აქ yup ზედმეტია ////////////////

    const valid = yup.object().shape({
        // email: yup.string(),
        // password: yup.string(),
    });


    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(valid)
        // mode: 'onSubmit'

    });

    const onSubmited = async (data) => {
        try {
            setEmailError("");
            setPasswordError('');
            setUnauthenticated('');
            const resp = await auth(data);
            console.log("response", resp.token);
            if (resp?.token) {
                localStorage.setItem("authorToken", resp.token);
                navigate("/");
                console.log("Authorization successful:", resp);
            }
        } catch (error) {
            console.error(error);
            if (error.response.data.message !== "The email field is required. (and 1 more error)")
                setUnauthenticated(error.response.data.message)
            setEmailError(error.response.data.errors.email)
            setPasswordError(error.response.data.errors.password)

        }
    }


    return (
        <div className="Registration">
            <img className='Cover_png' src={coverPng} alt="" />
            <div className="Registration_right">
                <p className="Registration_title">Log in</p>
                <form
                    onSubmit={handleSubmit(onSubmited)}
                    action=""
                    className='My_form'>

                    {unauthenticated && <p>{unauthenticated}</p>}
                    <div className='input_data_container'>

                        <input className='Input_data'
                            type="email"
                            placeholder='Email'
                            {...register('email')}
                        />
                        {emailError && <p className="Server_error">{emailError}</p>}
                    </div>
                    <div className='Password_input'>
                        <div className='input_data_container'>
                            <input className='Input_data'
                                type={showPassword ? "text" : "password"}
                                placeholder='Password'
                                {...register('password')}
                            />
                            {passwordError && <p className="Server_error">{passwordError}</p>}
                        </div>
                        <img
                            className='View'
                            src={view}
                            alt=""
                            onClick={() => setShowPassword(!showPassword)} />
                    </div>
                    <div className='Submit_flex'>
                        <button type="submit" className='Submit_register'>Log in</button>
                        <div className='Already_flex'>
                            <p className='Already_member'>Not a member?</p>
                            <Link className='Already_login' to={"/registration"}>Register</Link>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}