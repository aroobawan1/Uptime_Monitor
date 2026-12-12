import { useNavigate } from "react-router-dom";
import "./index.css";

export default function Dashboard() {
    const navigate = useNavigate();

    const handleClick = async () => {
        const input = prompt("Enter monitor URL:");

        if (!input) return;

        try {
            new URL(input);
        } catch {
            console.error("Please enter a valid URL");
            return;
        }

        const monitor = {
            url: input,
            status: "active"
        };

        try {
            const response = await fetch("http://localhost:3000/Dashboard", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(monitor)
            });

            const data = await response.json();
            console.log("dashboard response:", data);

        } catch (error) {
            console.error("Dashboard request failed:", error);
        }
    };

    return (
        <div className="background-container">
            <h2>Welcome to Uptime Monitor</h2>
            <button className="btn" onClick={handleClick}>URL</button>
            <button className="btn2" onClick={() => navigate('/monitors')}> List </button>

        </div>
    );
}
