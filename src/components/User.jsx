














































// import { useContext } from "react";
// import { Link } from "react-router-dom";
// import { Mycontext } from "../context/Context";

// function User(){
//     const {user,setUsers}=useContext(Mycontext);
//     return(
//         <div>
//             <h1 className="text-3xl">User List:-</h1>
//             <div className="flex w-1/2 flex-col mt-10">
//                {
//                 user.map((u)=>(
//                     <Link to={`/user/${u.id}`}
//                     className="mb-3 bg-red-200 p-3"
//                     >
//                     {u.username}
//                     </Link>
//                 ))
//                }
//             </div>   
//          </div>
//     )
// }
// export default User;




































// import { Link } from "react-router-dom";
// function User(){
//     return(
//         <div className=" w-1/2 m-auto mt-10">
//             <h1 className="text-4xl font-bold">User</h1>
//            <div className="flex flex-col gap-2">
//             <Link className="text-2xl font-bold mb-3 hover:bg-red-500 p-2 rounded-md" to="/user/aman" >Aman</Link>
//             <Link className="text-2xl font-bold p-2  hover:bg-red-500 rounded-md" to="/user/rishikesh">Rishikesh</Link>
//             <Link className="text-2xl font-bold p-2  hover:bg-red-500 rounded-md" to="/user/rahul">Rahul</Link>
//            </div>
         
//         </div>
//     )
// }
// export default User;