import { useContext, useState } from "react";
import { Mycontext } from "../../context/AuthContext";

function Createtask() {
    const [taskTitle, setTaskTitle] = useState('');
    const [taskDate, settaskDate] = useState('');
    const [assignTo, setAssignTo] = useState('');
    const [category, setCategory] = useState('');
    const [taskDescription, settaskDescription] = useState('');

    const [userdata, setUserdata] = useContext(Mycontext);

    function handleSubmit(e) {
        e.preventDefault();

        const NewTask = {
            active: false,
            newTask: true,
            completed: false,
            failed: false,
            taskTitle,
            taskDescription,
            taskDate,
            category,
        };

        const data = [...userdata];

        data.forEach((elem) => {
            if (assignTo === elem.firstname) {
                elem.tasks.push(NewTask);
                elem.taskNumbers.newTask++;
            }
        });

        setUserdata(data);
        localStorage.setItem("employees", JSON.stringify(data));

        setTaskTitle("");
        settaskDate("");
        setAssignTo("");
        setCategory("");
        settaskDescription("");
    }

    return (
        <div className="mt-8 rounded-2xl bg-[#1e293b] border border-slate-700 shadow-xl p-8">

            <form
                onSubmit={handleSubmit}
                className="flex flex-wrap justify-between items-start"
            >

                <div className="w-1/2">

                    <div className="mb-4">
                        <h3 className="mb-1 text-gray-300">Task Title</h3>

                        <input
                            value={taskTitle}
                            onChange={(e) => setTaskTitle(e.target.value)}
                            placeholder="Task Title"
                            className="w-4/5 rounded-lg bg-[#0f172a] border border-slate-600 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 outline-none transition"
                        />
                    </div>

                    <div className="mb-4">
                        <h3 className="mb-1 text-gray-300">Date</h3>

                        <input
                            type="date"
                            value={taskDate}
                            onChange={(e) => settaskDate(e.target.value)}
                            className="w-4/5 rounded-lg bg-[#0f172a] border border-slate-600 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 outline-none transition"
                        />
                    </div>

                    <div className="mb-4">
                        <h3 className="mb-1 text-gray-300">Assign To</h3>

                        <input
                            value={assignTo}
                            onChange={(e) => setAssignTo(e.target.value)}
                            placeholder="Employee Name"
                            className="w-4/5 rounded-lg bg-[#0f172a] border border-slate-600 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 outline-none transition"
                        />
                    </div>

                    <div>
                        <h3 className="mb-1 text-gray-300">Category</h3>

                        <input
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            placeholder="Design, Dev, etc."
                            className="w-4/5 rounded-lg bg-[#0f172a] border border-slate-600 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 outline-none transition"
                        />
                    </div>

                </div>

                <div className="w-2/5">

                    <h3 className="mb-1 text-gray-300">
                        Description
                    </h3>

                    <textarea
                        value={taskDescription}
                        onChange={(e) => settaskDescription(e.target.value)}
                        placeholder="Task Description"
                        className="h-40 w-full rounded-lg bg-[#0f172a] border border-slate-600 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition"
                    />

                    <button className="mt-5 w-full rounded-lg bg-blue-600 py-3 font-semibold hover:bg-blue-700 transition shadow-lg hover:shadow-blue-500/30">
                        Create Task
                    </button>

                </div>

            </form>

        </div>
    );
}

export default Createtask;