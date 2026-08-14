




























































// import { useNavigate, useParams } from "react-router-dom";
// import { Mycontext } from "../context/Context";
// import { useContext } from "react";
// function Userdetail(){
//     const {user,setUsers}=useContext(Mycontext);
//     const {id} = useParams();
//     const navigate=useNavigate();
//     return(
//         <div>
//             {
//                   <div>
//                     <h1>
//                     {user[id].username}
//                     </h1>
//                     <h2>
//                         {user[id].city}
//                     </h2>
//                     <button className="rounded-full mt-5 bg-red-500 p-2"
//                     onClick={()=>navigate(-1)}>Go Back</button>
//                     </div>
                   
//             }
//         </div>
//     )
// }
// export default Userdetail;





































// import { useParams, useNavigate } from "react-router-dom";
// function Userdetail(){
//     const {name} = useParams();
//     const navigate = useNavigate();
//     const handleGoBack = () => {    
//         navigate("/user");
//     }
//     return(
//         <div>
//             <h1 className="text-4xl font-bold">Userdetail</h1>
//             <h1 className="text-2xl font-bold">Userdetail of {name}</h1>
//             <p>hello {name} how are you?</p>
//             <button onClick={handleGoBack} className="bg-blue-500 text-white p-2 rounded-md">Go Back</button>
//         </div>
//     )
// }
// export default Userdetail;