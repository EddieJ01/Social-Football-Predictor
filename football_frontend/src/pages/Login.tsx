import './Login.css'

import NavBar from '../components/NavBar'

function Login() {

    return (

        <>
        <NavBar />
        
        <div className="login-page">
            <div className="login-box-container">
                <div className="prompt-container">
                    <h3 className='login-prompt'>Login</h3>
                    <h4 className='to-get-started'>to get started</h4>
                </div>
                <div className="login-form">
                    <input className="email-input" type="text" placeholder="name@emaill.com" />
                    <input className="password-input" type="text" placeholder="Password" />

                    <a className="forgot-pword" href="">Forgot Password?</a>

                    <button className="submit-login">Continue</button>

                    <h6 className='new-user-prompt'>New User? <span><a className='register-link' href="">Register</a> </span></h6>
            
                </div>
            </div>
        </div>
        </>
        
    )
}

export default Login