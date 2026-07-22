import { useEffect, useState } from "react";
import Task4ThemeService from "../services/Task4ThemeService";

function Task4Header() {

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
                backgroundColor: theme === "Light" ? "white" : "black",
                color: theme === "Light" ? "black" : "white",
                padding: "20px",
                textAlign: "center"
            }}
        >
            <h1>Header - {theme} Theme</h1>
        </div>

    );

}

export default Task4Header;