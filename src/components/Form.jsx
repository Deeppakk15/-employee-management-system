












































// import { useForm } from "react-hook-form";

// function Form({adduser}){
//     const { register, handleSubmit,reset } = useForm();
//     const datatoadduser = (data) => {
//         adduser(data);
//         reset();
//     };
//     return (
//         <div className="mt-10">
//         <form className="flex gap-10" onSubmit={handleSubmit(datatoadduser)}>
//             <input className=" bg-white p-2 rounded-md m" type="text" placeholder="Name" {...register("name")} />
//             <input className=" bg-white p-2 rounded-md" type="text" placeholder="Email" {...register("email")} />
//             <input className=" bg-white p-2 rounded-md"  type="text" placeholder="Image URL" {...register("image")}   />
//             <button type="submit" className="bg-blue-500 text-white p-2 rounded-md">Submit</button>
//         </form>
//         </div>
//     )
// }
// export default Form;