import { useState, useEffect } from "react";

export default function MonitorsDisplay() {
    const url = "http://localhost:3000";
    const [monitors, setMonitors] = useState([]);

    async function getMonitors() {
        try {
            const response = await fetch(`${url}/monitors`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                },
            });

            const data = await response.json();
            console.log("data: ", data);

            if (data.success) {
                setMonitors(data.monitors || []);
            } else {
                console.log("Failed to load monitors", data.error);
                setMonitors([]);
            }
        } catch (error) {
            console.log("error: ", error);
            setMonitors([]);
        }
    }

    useEffect(() => {
        getMonitors();
    }, []);

    const handleStop = async (monitorUrl) => {
        try {
            const response = await fetch(`${url}/stopMonitor`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ url: monitorUrl })
            });

            const data = await response.json();
            if (data.success) {
                console.log("Monitor stopped:", data.message);
                getMonitors(); // Refresh the list
            } else {
                console.error("Error stopping monitor:", data.error);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    const handleStart = async (monitorUrl) => {
        try {
            const response = await fetch(`${url}/startMonitor`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ url: monitorUrl })
            });

            const data = await response.json();
            if (data.success) {
                console.log("Monitor started:", data.message);
                getMonitors(); // Refresh the list
            } else {
                console.error("Error starting monitor:", data.error);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <div>
            <h1>Monitors</h1>

            {monitors.length === 0 ? (
                <p>No monitors found.</p>
            ) : (
                <div className="monitor-list">
                    {monitors.map((monitor) => (
                        <div key={monitor.id} className="monitor-card">
                            <h2>{monitor.url}</h2>
                            <p><strong>Status:</strong> {monitor.status}</p>
                            <p><strong>Response time:</strong> {monitor.time}</p>
                            <button onClick={()=> handleStart(monitor.url)}> Start </button>
                            <button onClick={()=> handleStop(monitor.url)}> Stop </button>

                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}