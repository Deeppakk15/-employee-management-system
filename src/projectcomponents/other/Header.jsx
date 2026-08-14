function Header(props) {
    const { setUser, data } = props;

    function Logoutuser() {
        localStorage.removeItem("LoggedInUser");
        setUser(null);
    }

    return (
        <div className="flex justify-between items-center bg-slate-800/70 backdrop-blur-md border border-slate-700 rounded-2xl px-8 py-9 shadow-xl">

            <div>
                <p className="text-gray-400 text-lg">
                    Welcome Back,
                </p>

                <h1 className="text-4xl font-bold mt-1">
                    <span className="text-blue-400">
                        {data?.firstname}
                    </span>
                    <span className="ml-2">👋</span>
                </h1>
            </div>

            <button
                onClick={Logoutuser}
                className="bg-red-500 hover:bg-red-600 active:scale-95 transition-all duration-200 px-6 py-3 rounded-xl font-semibold shadow-lg"
            >
                Logout
            </button>

        </div>
    );
}

export default Header;