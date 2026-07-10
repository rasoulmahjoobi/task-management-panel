import { useState } from "react";
import "./addTask.css";
function AddTask(props) {

const [addTask,setAddtask] = useState("")

  return (
    <div className="add-contaner ">
      <p> افزودن کار جدید ➕</p>
      <div className="add-div">
        <button onClick={()=>{props.setTaskList((prev)=>
            ([...prev,{id:Math.random(),title:addTask,status:"todo"}]))}} className="add-btn">افزودن</button>
        <input
          className="add-input-title"
          placeholder="عنوان کار را وارد کنید"
          value={addTask}
          onChange={(e) => setAddtask(e.target.value)}
        />
      </div>
    </div>
  );
}
export default AddTask;
