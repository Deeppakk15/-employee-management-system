import { useContext } from "react";
import { Mycontext } from "../../context/AuthContext";

function Alltask() {

    const [userdata] = useContext(Mycontext);

    return (

        <div className="mt-8 rounded-2xl bg-[#1e293b] border border-slate-700 shadow-xl p-8">

            <div className="mb-4 flex rounded-xl bg-[#0f172a] border border-slate-700 py-4 font-semibold">

                <h2 className="w-1/5 text-center">
                    Employee Name
                </h2>

                <h2 className="w-1/5 text-center">
                    New Task
                </h2>

                <h2 className="w-1/5 text-center">
                    Active
                </h2>

                <h2 className="w-1/5 text-center">
                    Completed
                </h2>

                <h2 className="w-1/5 text-center">
                    Failed
                </h2>

            </div>

            {userdata.map((emp) => (

                <div
                    key={emp.id}
                    className="mb-3 flex rounded-xl bg-[#24324b] border border-slate-700 py-4 hover:bg-[#2d3d5b] transition-all duration-300"
                >

                    <h2 className="w-1/5 text-center">
                        {emp.firstname}
                    </h2>

                    <h2 className="w-1/5 text-center">
                        {emp.taskNumbers.newTask}
                    </h2>

                    <h2 className="w-1/5 text-center">
                        {emp.taskNumbers.active}
                    </h2>

                    <h2 className="w-1/5 text-center">
                        {emp.taskNumbers.completed}
                    </h2>

                    <h2 className="w-1/5 text-center">
                        {emp.taskNumbers.failed}
                    </h2>

                </div>

            ))}

        </div>

    );
}

export default Alltask;