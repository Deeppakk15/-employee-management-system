import { createContext, useState,useEffect } from "react";
import { getLocalStorage ,setLocalStorage } from "../projectcomponents/other/LocalDatabase";
export const Mycontext=createContext();
function AuthContext({ children }) {
    const [userdata,setUserdata] = useState(null);
    useEffect(()=>{
        if (!localStorage.getItem("employees")) {
        setLocalStorage();
    }
        const{employees}=getLocalStorage();
        setUserdata(employees);
    }, []);
    return(
        <Mycontext.Provider value={[userdata,setUserdata]}>
            {children}
        </Mycontext.Provider>
    );
};
    export default AuthContext;


















// import { createContext, useState } from "react";
// export const Mycontext=   createContext();
// const Datacontext=(ex)=>{
//     const [user,setUsers]=useState([
//         {id:0,username:"deepak gupta",city:"GORAKHPUR"},
//         {id:1,username:"rahul nishad",city:"sharaiya"},
//         {id:2,username:"mahtab khan",city:"pakadi"}
//     ]);
//     return(
//         <Mycontext.Provider value={{ user, setUsers }}>
//             {ex.children}
//         </Mycontext.Provider>
//     );
// };
// export default Datacontext;
