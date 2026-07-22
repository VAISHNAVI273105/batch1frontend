import { useEffect, useState } from "react";
import Task4ThemeService from "../services/Task4ThemeService";
import Task4ThemeLabel from "../molecules/Task4ThemeLabel";
import Task4Button from "../atoms/Task4Button";

function Task4ThemePanel() {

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
                textAlign: "center",
                marginTop: "20px"
            }}
        >

            <Task4ThemeLabel theme={theme} />

            <Task4Button
                text="Toggle Theme"
                onClick={() => Task4ThemeService.toggleTheme()}
            />

        </div>

    );

}

export default Task4ThemePanel;