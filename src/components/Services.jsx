









































// import { useState,useEffect } from "react";
// function Services(){
//     const[data1,setData1]=useState("This is small data");
//     const[data2,setData2]=useState("This is large data");
//     useEffect(()=>{
//         console.log("Component is created");
//         return()=>{
//             console.log("Component is deleted");
//         }
//     },[data2]);
 

//     return(
//         <>
//            <h1 className="bg-red-400">{data1}</h1>
//         <button className="bg-pink-400 rounded-full" onClick={()=>setData1("Small data is changed")} >Change Small Data</button>
//         <h2 className="bg-green-300">{data2}</h2>
//         <button className="bg-pink-400 rounded-full" onClick={()=>setData2("Large data is changed")}>Change Large Data</button>
//         </>
        
//     )
// }
// export default Services;   