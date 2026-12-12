import { useState } from "react";
import './index.css';
import SignUp from './SignUp.jsx';
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Login() {
    const [name, setName] = useState("");
    const [pass, setPass] = useState("");
    const navigate = useNavigate();

    async function sendLoginToBackend() {
        const url = "http://localhost:3000";
        const userdata = {
            username: name,
            password: pass
        }

        try {
            const response = await fetch(url + "/userLogin", {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userdata)
            });
            const data = await response.json()
            console.log("login response", data)
            return data.success === true;

        } catch (error) {
            console.log("error upload name", error)
            return false;
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const ok = await sendLoginToBackend();

        if (ok) {
            navigate('/Dashboard');
        }
        else {
            console.log("Login unsuccessfull")
        }
    }

    return (
        <div className="background">
            <h1>Uptime Monitor</h1>
            <div className="login-container" >
                <h2 className="login-font"> Login </h2>
                <div className="text-bar-container">
                    <form onSubmit={handleSubmit}>
                        <div className='text-bar-container'>
                            <input
                                type="text"
                                className="text-bar-input"
                                placeholder="Username"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                            <input
                                type="text"
                                className="text-bar-input"
                                placeholder="Password"
                                value={pass}
                                onChange={(e) => setPass(e.target.value)}
                            />
                        </div>
                        <button type="submit">Login</button>
                    </form>
                    <h2> Don't have an account? </h2>
                    <button onClick={() => navigate('/signUp')}
                    > SignUp </button>
                </div>
            </div>
        </div>

    );
}

