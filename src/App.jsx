import { Key } from "lucide-react";
import React, { useState } from "react";

const App = () => {
  const [notes, setNotes] = useState("");
  
  const [detail, setDetail] = useState("");

  const [task, setTask] = useState([""]);


  const submitHandler = (elem) => {
    elem.preventDefault();
    
    const copytask = [...task];

    copytask.push({notes,detail})
    setTask(copytask)
    console.log(copytask);
    
    
  
    setDetail("");

    setNotes("");
  };
  return (
    <div className="bg-gray-950 h-screen lg:flex text-white">
      <form
        onSubmit={(elem) => {
          submitHandler(elem);
        }}
        className="flex flex-col lg:w-1/2 gap-4  items-start p-10"
      >
        <h1 className="text-4xl font-bold">Add Your Notes</h1>
        {/* PEHLA INPUT */}
        <input
          type="text"
          placeholder="Enter Your Notes Heading"
          className="px-5 py-2 w-full border-2 font-medium rounded outline-none"
          value={notes}
          onChange={(elem)=>{
            setNotes(elem.target.value)
            
          }}
        />
        {/* Dushra INPUT */}
        <textarea
          type="text"
          placeholder="Write Details"
          className="px-5 h-32 py-2 w-full font-medium border-2 outline-none rounded"
          value={detail}
          onChange={(e)=>{
            setDetail(e.target.value)
            
          }}
        />
        <button className="bg-white w-full active:scale-95 font-medium text-black px-2 py-5 rounded"
        
        >
          Add Notes
        </button>
      </form>
      <div className=" bg-amber-950 lg:border-l-2 lg:w-1/2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="gap-5 flex flex-wrap h-full overflow-auto mt-10 ">
          {/* <div className="h-50 w-40 bg-amber-50 rounded-2xl"></div> */}
          {task.map(function(item,idx) {

            return <div key={idx} className="h-50 w-40 py-9 px-4 text-black rounded-2xl bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] bg-cover">
              <h3 className="text-xl font-bold">{item.notes}</h3>
              <p>{item.detail}</p>
            </div>
          })}
          
        </div>
      </div>
    </div>
  );
};

export default App;
