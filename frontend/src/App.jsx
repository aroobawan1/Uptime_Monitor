import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from './assets/login.jsx';
import SignUp from './assets/SignUp.jsx';
import Dashboard from '../components/Dashboard.jsx';
import MonitorsDisplay from './assets/MonitorsDisplay.jsx';


function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/Login" replace />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/signUp" element={<SignUp />} />
            <Route path = "/Dashboard" element = {<Dashboard/>}/>
            <Route path = "/monitors" element ={<MonitorsDisplay/>}/>
        </Routes>

    )
}
export default App;