function CompleteTask({ data }) {
    return (
        <div className="flex flex-shrink-0 flex-col justify-between w-[380px]  h-[300px]   shadow-xl hover:shadow-2xl transition-all duration-300 bg-green-500 rounded-2xl p-6">

            <div className="flex justify-between">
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

            <button className="mt-6 bg-slate-900 py-3 rounded-lg font-semibold">
                Completed
            </button>

        </div>
    );
}

export default CompleteTask;