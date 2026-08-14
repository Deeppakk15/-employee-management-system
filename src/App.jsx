import Login from "./projectcomponents/Auth/Login"
import { useEffect,useState } from "react";
import { setLocalStorage } from "./projectcomponents/other/LocalDatabase";
import EmployeeDashboard from "./projectcomponents/Dashboard/EmployeeDashboard";
import AdminDashboard from "./projectcomponents/Dashboard/AdminDashboard";
import { useContext } from "react";
import { Mycontext } from "./context/AuthContext";
function App(){
   const [user,setUser] = useState(null);
   const[LoggedInUser,setLoggedInUserData] = useState(null);
   const [authData]=useContext(Mycontext);
   useEffect(()=>{
    const loggedInUser = localStorage.getItem('LoggedInUser');
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      setUser(userData.role);
      setLoggedInUserData(userData.data);
    }
   },[])



   const handlelogin=(email,password)=>{
    if(email=='admin@company.com' && password=='123'){

    const admin = {
        firstname: "Admin"
      };

        setUser('admin');
         setLoggedInUserData(admin);
        localStorage.setItem('LoggedInUser',JSON.stringify({
        role: "admin",
        data: admin
    }));
   }  
   else if(authData ){
     const employee = authData.find((item)=>item.email===email && item.password===password);
     if(employee){
        setUser('employee');
        setLoggedInUserData(employee);
        localStorage.setItem('LoggedInUser',JSON.stringify({role:'employee',data:employee}));
     }
   }
   else{
    alert("Invalid credentials");
   }
}
    return(
<>
{!user ? <Login handlelogin={handlelogin} /> : null}
{user==='admin' ? <AdminDashboard  data={LoggedInUser} setUser={setUser} /> : (user==='employee' ? <EmployeeDashboard setUser={setUser} data={LoggedInUser}/> : null)}
</>
)
}
export default App























// import { Link, Route,Routes } from "react-router-dom";
// import Home from "./components/Home"
// import User from "./components/User"
// import About from "./components/About"
// import Userdetail from "./components/Userdetail"
// function App(){
// return(
//     <>
//     <nav className="flex justify-center gap-5">
//         <Link to ="/">Home</Link>
//         <Link to="/user">User</Link>
//         <Link to="/about" >About</Link>
//     </nav>
// <hr/>
// <Routes>
// <Route path="/" element={<Home/>}/>
// <Route path="/user" element={<User/>} />
// <Route path="/user/:id" element={<Userdetail/>} />
// <Route path="/about" element={<About/>} />
// </Routes>
//     </>
// )
// }
// export default App;









































// import { Link, Route,Routes } from "react-router-dom";
// import Home from "./components/Home"
// import Services from "./components/Services"
// import Show from "./components/Show"
// function App(){
//     return(
//     <div>
//   <nav className="flex justify-center gap-5 ">
//     <Link to="/">Home</Link>
//     <Link to="/services">Services</Link>
//     <Link to="/show">Show</Link>
//   </nav>
//      <hr/>
//      <Routes>
//      <Route path="/" element= {<Home/>} />
//      <Route path="/services" element= {<Services/> }/>
//      <Route path="/show" element= {<Show/>}/>
//      </Routes>
//     </div>
//     )
// }
// export default App;

















































// import Navbar from "./components/Navbar";
// import Routing from "./utils/Routing";
// function App(){
// return(
// <>
// <Navbar/>
// <Routing/>
// </>
// );
// }
// export default App;







































// import { useState } from "react";
// import Card from "./components/Card";
// import Form from "./components/Form";
// function App(){
//   const [users,SetUsers]=useState([]);
//   const adduser=(data)=>{
//     SetUsers([...users,data]);
//   }
//   const removeuser=(indextoremove)=>{
//     SetUsers(users.filter((item,index)=>index!==indextoremove));
//   }
//   return(
//     <div className="w-full h-screen flex  flex-col items-center justify-center bg-zinc-200">
//       <div className="Cards min-h-[50%] max-h-[50%] w-[80%] flex flex-wrap items-center overflow-auto justify-center gap-4 p-4 rounded-md">    
//      {
//       users.map((item,index)=>(
//         <Card key={index} user={item} indextoremove={index} removeuser={removeuser} />
//       ))
//      }
//         </div>
//      <Form  adduser={adduser} /> 
//     </div>
//   )
// }
// export default App;



































// import { useForm } from "react-hook-form";
// function App(){
//   const{register,handleSubmit}=useForm();
//   return(
//   <div className="p-4">
//       <form onSubmit={handleSubmit((data)=>{})}>
//         <input  {...register("name")}  type="text" placeholder="enter your name..." />
//         <input {...register("email")} type="text" placeholder="enter your email..." />
//         <input type="submit"/>
//       </form>

//   </div>
//   )
// }
// export default App;  





































// import { useState } from "react";
// import Card from "./components/Card";
// import Navbar from "./components/Navbar";
// function App(){
//   const data=[{name:"one day", artist:"Karan aujla",image:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1964&ixlib=rb-4.0.3",Added:false}, 
//     {name:"one love", artist:"Honey singh",image:"https://plus.unsplash.com/premium_photo-1664875849194-0adbac28529f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fG1vZGVsfGVufDB8fDB8fHww",Added:false},
//      {name:"one hope", artist:"Badsah",image:"https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",Added:false}, 
//      {name:"Baarish", artist:"Krishna",image:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1976&ixlib=rb-4.0.3",Added:false} ];
 
// const[realdata,SetRealData]=useState(data);
//  const clickaddbutton=(targetindex)=>{
//     SetRealData((prevData)=>prevData.map((item,index)=>{
//       if(index===targetindex) return {...item,Added:!item.Added};
//       return item;
//     }))
//   }
// return(
//   <div className="w-full h-screen bg-zinc-200 ">
// <Navbar data={realdata} />
// <div className="flex gap-20 flex-wrap mt-20">
//   {realdata.map((item,index)=>(
//     <Card key={index} values={item} targetindex={index} clickaddbutton={clickaddbutton} />
//   ))}
// </div>
// </div>
// )

// }
// export default App;  


































// import { useState } from "react";
// import Card from "./components/Card";
// function App(){
//   const data=[{name:"John", description:"Engineer",image:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1964&ixlib=rb-4.0.3",friend:false}, 
//     {name:"Jane", description:"Manager",image:"https://plus.unsplash.com/premium_photo-1664875849194-0adbac28529f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fG1vZGVsfGVufDB8fDB8fHww",friend:false},
//      {name:"Bob", description:"Designer",image:"https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",friend:false}, 
//      {name:"Alice", description:"Developer",image:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1976&ixlib=rb-4.0.3",friend:false} ];
 

//      const[realdata,SetRealData]=useState(data);
//      const handleFriendsButton=(targetindex)=>{
//       SetRealData((previous)=> previous.map((item,index)=>{
//           if(index===targetindex) 
//             return {...item, friends:!item.friends};
//           else
//             return item;
//         }))
//       };
     
//      return( 
//   <div className="w-full h-screen items-center justify-center flex gap-2 bg-zinc-300 p-2">
//    { realdata.map((item,index)=>{
//     return(
//       <Card    key={index} values={item} targetindex={index} handleFriendsButton={handleFriendsButton}  />
//     )
// })}

// </div>
//     )
// }
// export default App;  





















// import Card from "./components/Card";
// function App(){
  
//   return(
//     <>
// <Card text="KNOW MORE"     color="bg-blue-300" />
// <Card text="DOWNLOAD NOW"  color="bg-red-300"/>
// </>
//     )
// }
// export default App;  


























// import { useState } from "react";
// import { FaArrowRightLong } from "react-icons/fa6";
// function App(){
//    const[val,setVal] =useState(false);
//   return   (
//   <div className="main bg-white-200 w-full h-screen flex items-center justify-center ">
//     <div className="bg-red-300 w-60 h-32 flex overflow-hidden relative rounded-md">
//       <img className={`shrink-0  transition-transform duration-500 object-cover ${val===false ? 'translate-x-[0%]' : '-translate-x-[100%]'} w-full h-full`}  src=" https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1964&ixlib=rb-4.0.3" alt="" />
//       <img className={`shrink-0  transition-transform duration-500 object-cover ${val===false ? 'translate-x-[0%]' : '-translate-x-[100%]'} w-full h-full`} src="https://plus.unsplash.com/premium_photo-1664875849194-0adbac28529f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fG1vZGVsfGVufDB8fDB8fHww" alt="" />
//       <span onClick={()=>setVal(()=>!val)} className="absolute w-8 h-8 left-1/2 top-2/3 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center bg-[#dadada8b] rounded-full">
//         <FaArrowRightLong size={".7em"}  />
//       </span>

//     </div>
//     </div>
//     )
// }
// export default App;  






































// import { useState } from "react";
// function App(){
//         const[val,setVal] = useState([{name:"rahul",age:26},{name:"deepak",age:16},{name:"Aman",age:25}]);
//   return   (
//   <div className="main bg-white-200 w-full h-screen flex items-center justify-center ">
//     {
//       <div className="px-1 py-1 ">
//         {val.map((item)=>(
// <div>
// <h2>{item.name}</h2>
// <h2>{item.age}</h2>
// </div>
//        ) )}
//         <button onClick={()=>setVal(()=>val.map(item=>item.name==="Aman"? ({name:"Aman",age:12}):item))} className={`mt-2 px-1 rounded-md py-1 ${ val.isbanned ? "bg-blue-300":"bg-red-400"}`}>Change</button>
//    
//  </div> 
//  
// }
//   </div>
//   );
// }
// export default App;


























// import { useState } from "react";
// function App(){
//         const[val,setVal] = useState([1,2,3,4,5,6,7]);
//   return   (
//   <div className="main bg-white-200 w-full h-screen flex items-center justify-center ">
//     {
//       <div className="px-1 py-1 ">
//         {val.map(item=><h2>{item}</h2>)}
//         <button onClick={()=>setVal(()=>val.filter((item,index)=>item%2!==0))} className={`mt-2 px-1 rounded-md py-1 ${ val.isbanned ? "bg-blue-300":"bg-red-400"}`}>Change</button>
//       </div>
// }
//   </div>
//   );
// }
// export default App;

























// import { useState } from "react";
// function App(){
//         const[val,setVal] = useState([1,2,3,4,5,6,7]);
//   return   (
//   <div className="main bg-white-200 w-full h-screen flex items-center justify-center ">
//     {
//       <div className="px-1 py-1 ">
//         {val.map(item=><h2>{item}</h2>)}
//         <button onClick={()=>setVal(val.filter((item,index)=>index!==2))} className={`mt-2 px-1 rounded-md py-1 ${ val.isbanned ? "bg-blue-300":"bg-red-400"}`}>Change</button>
//       </div>
// }
//   </div>
//   );
// }
// export default App;


























// import { useState } from "react";
// function App(){
//         const[val,setVal] = useState([1,2,3,4,5,6,7]);
//   return   (
//   <div className="main bg-white-200 w-full h-screen flex items-center justify-center ">
//     {
//       <div className="px-1 py-1 ">
//         {val.map(item=><h2>{item}</h2>)}
//         <button onClick={()=>setVal(prev=>prev.filter((item,index)=>index!==prev.length-1))} className={`mt-2 px-1 rounded-md py-1 ${ val.isbanned ? "bg-blue-300":"bg-red-400"}`}>Change</button>
//       </div>
// }
//   </div>
//   );
// }
// export default App;






















// import { useState } from "react";
// function App(){
//         const[val,setVal] = useState({name:"harsh",age:"25",isbanned:false});
//   return   (
//   <div className="main bg-white-200 w-full h-screen flex items-center justify-center ">
//     {
//       <div className="px-1 py-1 ">
//         <h3> Name: {val.name}</h3>
//         <h4>Age: {val.age}</h4>
//         <h4> bannedstate: {val.isbanned.toString()}</h4>
//         <button onClick={()=>setVal({...val,isbanned:!val.isbanned})}  className={`mt-2 px-1 rounded-md py-1 ${ val.isbanned ? "bg-blue-300":"bg-red-400"}`}>Change</button>
//       </div>
// }
//   </div>
//   );
// }
// export default App;


















// import { useState } from "react";

// function App(){
//         const[val,setVal] = useState({name:"harsh",age:"25",isbanned:false});
//   return   (
//   <div className="main bg-white-200 w-full h-screen flex items-center justify-center ">
//     {
//       <div className="px-1 py-1 ">
//         <h3> Name: {val.name}</h3>
//         <h4>Age: {val.age}</h4>
//         <h4> bannedstate: {val.isbanned.toString()}</h4>
//         <button onClick={()=>setVal({...val,isbanned:!val.isbanned})}  className="  mt-2 px-1   rounded-md py-1 bg-blue-300">Change</button>
//       </div>
// }
//   </div>
//   );
// }
// export default App;
















// import { useState } from "react";

// function App(){
//         const[banned,setbanned] = useState(false);
//   return   (
//   <div className="main bg-white-200 w-full h-screen flex items-center justify-center ">
//     {
//       <div className="px-1 py-1 ">
//         <h3>{banned.toString()}</h3>
//         <button onClick={()=>setbanned(!banned)}  className="  mt-2 px-1   rounded-md py-1 bg-blue-300">Change</button>
//       </div>
// }
//   </div>
//   );
// }
// export default App;


































// import Card from "./components/Card";
// function App(){
//   return   (
//     <div>
//        <Card />
//     </div>
 
//   );
// }
// export default App;








// import Card from "./components/Card";
// function App(){
//   const data =['harsh','rahul','Animation']
//   return   (
//     <div>
//        {
// data.map((elem,index)=>(
//    <div key={index} className="px-3 py-4 bg-zinc-300 ronded-md w-fit" >
//     {elem}
//    </div>
// )) }


//     </div>
 
//   );
// }

// export default App;

