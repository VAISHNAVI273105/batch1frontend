import { useEffect, useState } from "react";
import Task4ThemeService from "../services/Task4ThemeService";

function Task4Content() {

    const [theme, setTheme] = useState(
        Task4ThemeService.getTheme()
    );

    useEffect(() => {

        Task4ThemeService.attach(setTheme);

        return () => {
            Task4ThemeService.detach(setTheme);
        };

    }, []);

    return (

        <div
            style={{
                backgroundColor: theme === "Light" ? "#f5f5f5" : "#444",
                color: theme === "Light" ? "black" : "white",
                padding: "20px",
                marginTop: "20px",
                textAlign: "center"
            }}
        >

            <h2>Content Area</h2>

            <p>
                Theme changes automatically.
            </p>

        </div>

    );

}

export default Task4Content;