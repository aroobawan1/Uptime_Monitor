import { useState } from 'react';
import './index.css';
import { useNavigate } from "react-router-dom";

export default function SignUp() {
    const [name, setName] = useState("")
    const [pass, setPassword] = useState("")
    const [emaill, setEmail] = useState("")
    const navigate = useNavigate();

    async function signup(e) {
        e.preventDefault()
        const url = "http://localhost:3000";

        const userData = {
            username: name,
            password: pass,
            email: emaill
        }

        try {
            const response = await fetch(url + "/userSignup", {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            });
            const data = await response.json()
            console.log("data: ", data)

        } catch (error) {
            console.log("error signup: ", error)
        }
    }

    return (
        <div className="background">
            <div className="login-container" >
                <h2 className="login-font"> Signup </h2>
                <div className="text-bar-container">
                    <form onSubmit={signup}>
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
                            placeholder="Email"
                            value={emaill}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <input
                            type="text"
                            className="text-bar-input"
                            placeholder="Password"
                            value={pass}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        </div>
                       <button type="submit">signup</button>
                       <button onClick={()=> navigate('/Login')}>login</button>

                   </form>
                </div>
            </div>
        </div>
    )
};