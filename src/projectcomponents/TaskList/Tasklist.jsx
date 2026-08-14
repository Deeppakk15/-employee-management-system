import AcceptTask from './AcceptTask';
import NewTask from './NewTask';
import CompleteTask from './CompleteTask';
import FailedTask from './FailedTask';
import { useContext, useState } from 'react';
import { Mycontext } from "../../context/AuthContext";
function Tasklist({data , setUser}) {
 const [userdata,setUserdata] = useContext(Mycontext);
 const updatedata=[...userdata];
   function updateTaskStatus(task,status){
      console.log("Function called");
    console.log(task);
    console.log(status);
    updatedata.forEach((emp)=>{
        if(emp.firstname == data.firstname){  
            emp.tasks.forEach((t)=>{
                if(t.taskTitle == task.taskTitle){
                if(status === 'completed'){
                    t.active = false;
                    t.completed = true;
                    t.failed = false;
                    t.newTask = false;
                    emp.taskNumbers.completed += 1;
                    emp.taskNumbers.active -= 1;
                } 
                if(status === 'failed'){
                    t.active = false;
                    t.completed = false;
                    t.failed = true;
                    t.newTask = false;
                    emp.taskNumbers.failed += 1;
                    emp.taskNumbers.active -= 1;
                }
               if(status === 'active'){
                    t.active = true;
                    t.completed = false;
                    t.failed = false;
                    t.newTask = false;
                    emp.taskNumbers.active += 1;
                    emp.taskNumbers.newTask -= 1;
               }
               if(status === 'newTask'){
                    t.active = false;
                    t.completed = false;
                    t.failed = false;
                    t.newTask = true;
                    emp.taskNumbers.newTask += 1;
                    emp.taskNumbers.active -= 1;
               }
                }
            })
        }

    })
    setUserdata(updatedata);
    console.log(updatedata);
    localStorage.setItem("employees", JSON.stringify(updatedata));
    }


    return (
        <div id="tasklist" className="flex overflow-x-auto gap-6 mt-10 w-full">
         {data.tasks.map((elem)=>{
            if(elem.active) {
                return <AcceptTask  updateTaskStatus={updateTaskStatus} key={elem.id} data={elem} />;
            }
            else if(elem.newTask) {
                return <NewTask updateTaskStatus={updateTaskStatus}  key={elem.id} data={elem} />;
            }
            else if(elem.completed) {
                return <CompleteTask updateTaskStatus={updateTaskStatus} key={elem.id} data={elem} />;
            }
            else if(elem.failed) {
                return <FailedTask updateTaskStatus={updateTaskStatus} key={elem.id} data={elem} />;
            }
            return null;
         })
        }
 </div>
    );
}
export default Tasklist;
