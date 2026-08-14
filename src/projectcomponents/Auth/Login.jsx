import { useState } from "react";

function Login({ handlelogin }) {
    const [inputemail, SetInputEmail] = useState("");
    const [inputpass, SetInputPass] = useState("");

    function SubmitHandler(e) {
        e.preventDefault();
        handlelogin(inputemail, inputpass);
    }

    return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">

            <div className="w-[420px] bg-slate-800/70 backdrop-blur-lg border border-slate-700 rounded-3xl shadow-2xl p-10">

                <h1 className="text-4xl font-bold text-center text-white">
                    EMS
                </h1>

                <p className="text-gray-400 text-center mt-2 mb-10">
                    Employee Management System
                </p>

                <form
                    onSubmit={SubmitHandler}
                    className="flex flex-col gap-5"
                >

                    <input
                        value={inputemail}
                        onChange={(e) => SetInputEmail(e.target.value)}
                        type="email"
                        placeholder="Enter Email"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-3 outline-none focus:border-blue-500 transition"
                    />

                    <input
                        value={inputpass}
                        onChange={(e) => SetInputPass(e.target.value)}
                        type="password"
                        placeholder="Enter Password"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-3 outline-none focus:border-blue-500 transition"
                    />

                    <button
                        className="mt-3 bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all duration-200 rounded-xl py-3 text-lg font-semibold shadow-lg"
                    >
                        Login
                    </button>

                </form>

                <div className="mt-10 border-t border-slate-700 pt-5">

                    <p className="text-center text-gray-400 text-sm">
                        Demo Credentials
                    </p>

                    <div className="mt-4 space-y-2 text-sm">

                        <div className="bg-slate-900 rounded-lg px-4 py-3">
                            <p className="font-semibold text-blue-400">
                                Admin
                            </p>

                            <p>Email : admin@company.com</p>
                            <p>Password : 123</p>
                        </div>

                        <div className="bg-slate-900 rounded-lg px-4 py-3">
                            <p className="font-semibold text-green-400">
                                Employee
                            </p>

                            <p>Email : rahul@company.com</p>
                            <p>Password : 123</p>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;