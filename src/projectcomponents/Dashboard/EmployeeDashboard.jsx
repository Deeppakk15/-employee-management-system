import Header from "../other/Header";
import Tasklistnumbers from "../other/Tasklistnumbers";
import Tasklist from "../TaskList/Tasklist";
import { useContext } from "react";
import { Mycontext } from "../../context/AuthContext";

function EmployeeDashboard(props) {
    const { data, setUser } = props;

    const [userdata] = useContext(Mycontext);
    const employee = userdata.find(
        (emp) => emp.firstname === data.firstname
    );
    return (
        <div className="min-h-screen bg-transparent px-8 py-5">
            <Header setUser={setUser} data={employee} />
            <Tasklistnumbers data={employee} />
            <Tasklist data={employee} setUser={setUser} />
        </div>
    );
}

export default EmployeeDashboard;