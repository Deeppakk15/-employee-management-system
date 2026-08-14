
































// import { useState,useEffect } from "react";
// import axios from "../utils/axios";
// function Show(){
//     const[products,SetProducts]=useState([]);
//           useEffect(()=>{
//             getproduct();
//           },[]);
//     function getproduct(){
//         //  const api="https://fakestoreapi.com/products";
//       axios.get("/products").then((resp)=>{
//              SetProducts(resp.data);
//       }).catch((err)=>console.log(err));
//     }
//       return(
//         <div> 
//         <ul>
//             {
//                 products.length>0?   (products.map((prdct)=>(
//                     <li key={prdct.id} className="rounded mb-2 p-5 bg-red-300">{prdct.title}</li>
//                 ))) : <h1>Loading...</h1>
//             }
//         </ul>
//         </div>
//     )

//     }
// export default Show;