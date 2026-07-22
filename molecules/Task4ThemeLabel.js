import Task4Text from "../atoms/Task4Text";

function Task4ThemeLabel({ theme }) {

    return (
        <Task4Text value={"Current Theme : " + theme} />
    );

}

export default Task4ThemeLabel;