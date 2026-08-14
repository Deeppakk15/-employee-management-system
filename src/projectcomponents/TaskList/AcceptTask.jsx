function AcceptTask({ data, updateTaskStatus }) {
    return (
       <div className="flex flex-shrink-0 flex-col justify-between w-[380px] h-[300px] bg-yellow-400 rounded-2xl  shadow-xl hover:shadow-2xl transition-all duration-300 p-6">

            <div className="flex justify-between items-center">
                <h3 className="bg-slate-900 px-4 py-1 rounded-full text-sm">
                    {data.category}
                </h3>

                <h4>{data.taskDate}</h4>
            </div>

            <div>
                <h2 className="text-3xl font-bold mt-5">
                    {data.taskTitle}
                </h2>

                <p className="mt-4 leading-7">
                    {data.taskDescription}
                </p>
            </div>

            <div className="flex gap-3 mt-6">

                <button
                    onClick={() => updateTaskStatus(data, "completed")}
                    className="flex-1 bg-green-600 hover:bg-green-700 transition rounded-lg py-3 font-semibold"
                >
                    Complete
                </button>

                <button
                    onClick={() => updateTaskStatus(data, "failed")}
                    className="flex-1 bg-red-600 hover:bg-red-700 transition rounded-lg py-3 font-semibold"
                >
                    Failed
                </button>

            </div>

        </div>
    );
}

export default AcceptTask;