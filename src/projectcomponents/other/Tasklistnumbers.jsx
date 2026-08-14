function Tasklistnumbers({ data }) {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

            <div className="bg-blue-500 rounded-2xl p-6 shadow-lg ">
                <h1 className="text-5xl font-bold">{data.taskNumbers.newTask}</h1>
                <h2 className="text-xl mt-2 font-medium">New Tasks</h2>
            </div>

            <div className="bg-green-500 rounded-2xl p-6 shadow-lg ">
                <h1 className="text-5xl font-bold">{data.taskNumbers.completed}</h1>
                <h2 className="text-xl mt-2 font-medium">Completed</h2>
            </div>

            <div className="bg-yellow-500 rounded-2xl p-6 shadow-lg ">
                <h1 className="text-5xl font-bold text-black">{data.taskNumbers.active}</h1>
                <h2 className="text-xl mt-2 font-medium text-black">Accepted</h2>
            </div>

            <div className="bg-red-500 rounded-2xl p-6 shadow-lg ">
                <h1 className="text-5xl font-bold">{data.taskNumbers.failed}</h1>
                <h2 className="text-xl mt-2 font-medium">Failed</h2>
            </div>

        </div>
    );
}

export default Tasklistnumbers;