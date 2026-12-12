import { useNavigate } from "react-router-dom";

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
        <div>
            <h2>Welcome to Dashboard</h2>
            <button onClick={handleClick}>Hello</button>
           <button onClick={()=> navigate('/monitors')}> monitors </button>

        </div>
    );
}
