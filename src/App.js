import { useState } from "react";
import "./App.css";
import AddTask from "./components/addTask/addTask";

function App() {
  const [taskList, setTaskList] = useState([]);
  console.log(taskList);
  
  return (
    <div className="App">
      <AddTask setTaskList={setTaskList} />
    </div>
  );

}
export default App;
