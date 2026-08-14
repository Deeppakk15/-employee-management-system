




































// function Card({user, indextoremove,removeuser}) {

//   return (
//     <div className="w-[15vw] p-4 bg-white rounded-lg shadow flex flex-col items-center gap-2">
//       <div className="w-15 h-15 rounded-full bg-blue-500">
//         <img className="w-full h-full object-cover" src={user.image} alt="" />
//       </div>
//       <h1 className="font-semibold text-xl text-center leading-none">{user.name}</h1>
//       <h4 className="opacity-60 text-xs font-semibold">{user.email}</h4>
//       <p className="text-xs text-center font-semibold leading-3 tracking-wide">lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. </p>
//       <button className="px-4 py-1 bg-red-500 text-white rounded" onClick={() => removeuser(indextoremove)}>Remove It</button>
//     </div>
//   );
// }
// export default Card;




































// function Card({values,targetindex,clickaddbutton}){
//     const{name,artist,image,Added}=values;
//     return   (
//          <div className="w-60 bg-zinc-100 p-4 flex gap-4 rounded-md shadow-md">
//            <div className="w-1/3 h-20 rounded-md overflow-hidden"> <img  className="w-full h-full object-cover" src={image} alt="" />  </div>
//               <div className="w-2/3 flex flex-col justify-between">
//               <h2 className="font-semibold">{name}</h2>
//                 <p className="text-xs">{artist}</p>
//                 </div>
//                 <button className={`p-1 ${Added ? "bg-blue-500":"bg-orange-500"} text-zinc-100 rounded-md`} onClick={()=>clickaddbutton(targetindex)}>
//                     {Added? "Added" : "Add to Favourites"}
//                 </button>
//          </div>    
//     )
// }
// export default Card;





































// function Card({values,targetindex,handleFriendsButton}){
//     const{name,description,image,friends}=values;
//     return (
//          <div className="w-52 bg-red-300 ">
//             <div className="w-full h-40"> <img  className="w-full h-full object-cover" src={image} alt="" /> </div>
//                 <div className="p-1">
//                     <h1>{name}</h1>
//                     <h4>{description}</h4>
//                     <button className="p-1 bg-blue-300" onClick={()=>handleFriendsButton(targetindex)}>{friends ? "Remove friend" : "Add friend"}</button>
//             </div>
//          </div>
//     )
// }
// export default Card;
























// function Card({text,color}){
//     return (
//         <button className={`${color} m-2 p-2 rounded-md`}> {text}</button>
//     )
// }
// export default Card;





























// function Card(){
// const data=[
//   {name:"Mahiya ve" ,discription:"mahiya ve is romantic song for couple"},
//   {name:"junoon",discription:"this song is dedicated to lovers"}
// ]
//   return (
// <div className="w-full h-screen text-xs bg-zinc-200 flex flex-col items-center justify-center gap-4 ">
//  {
//   data.map((elem,index)=>(
//  <div className=" w-90 px-[5px] py-[5px] bg-white">
//   <h3>{elem.name}</h3>
//   <p>{elem.discription}</p>
//    <button onClick={()=>{alert("chal raha hai")}} className="bg-blue-300 px-1 py-1" >Download Now</button> 
//  </div>
//   ))}
//   </div> 
//   );
// }
// export default Card;




































// function Card() {
//   const data=[{image:"https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name:"black model",discription:" black are bezt cfreateure in the teold so i il",isinstock:false},
//     {image:"https://images.unsplash.com/photo-1589156191108-c762ff4b96ab?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", name:"australia model",discription:" whit eare gpoof ddkfjdskfd fjdsf jde teold so i il",isinstock:true},
//     {image:"https://images.unsplash.com/photo-1542513217-0b0eedf7005d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJsYWNrJTIwbW9kZWx8ZW58MHx8MHx8fDA%3D", name:"new zealand model",discription:" newzweland is yhbhb d so i il",isinstock:false},
    
//   ]


//     return (
//         <div className='w-full h-screen bg-zinc-200 flex items-center justify-center gap-10'>
//             {
//             data.map((elem,index)=>(
//           <div key={index}   className='w-52 bg-zinc-100 rounded-md overflow-hidden'>
//                 <img className="w-full h-full object-cover"  src={elem.image} alt="" />
//         <div className="w-full px-3 py-4">
//             <h1 className="font-semibold">{elem.name}</h1>
//             <p className="text-xs mt-5"  >{elem.discription}
//             </p>
//             <button  className={`px-4 py-1 ${elem.isinstock ? "bg-sky-700":"bg-red-500"}  text-xs rounded text-zinc-100 `}>{elem.isinstock ? "In stock":"out of stock"}</button>
//         </div>
//         </div>
//            ) )}
//         </div>
//     );
// }
// export default Card;