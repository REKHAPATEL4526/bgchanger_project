import { useState } from "react";

function App() {
  const [color, setColor] = useState("white")

  return(
    <div className="w-full h-screen duration-200" 
      style={{backgroundColor: color}}
    >
      <div className="fixed flex justify-center bottom-12 inset-x-0 px-2">
      <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2
       rounded-3xl ">
        <button 
        onClick={() => setColor ("red")}
        
        className="outline-none px-4 py-1 rounded-full text-white shadow-md"
        style={{backgroundColor: "red"}}>Red</button>

         <button 
          onClick={() => setColor ("Green")}
         className="outline-none px-4 py-1 rounded-full text-white shadow-md"
        style={{backgroundColor: "green"}}>Green</button>

         <button
          onClick={() => setColor ("blue")}
         className="outline-none px-4 py-1 rounded-full text-white shadow-md"
        style={{backgroundColor: "blue"}}>blue</button>

         <button 
          onClick={() => setColor ("pink")}
         className="outline-none px-4 py-1 rounded-full text-white shadow-md"
        style={{backgroundColor: "pink"}}>pink</button>

         <button 
          onClick={() => setColor ("yellow")}
         className="outline-none px-4 py-1 rounded-full text-white shadow-md"
        style={{backgroundColor: "yellow"}}>yellow</button>

         <button 
          onClick={() => setColor ("orange")}
         className="outline-none px-4 py-1 rounded-full text-white shadow-md"
        style={{backgroundColor: "orange"}}>orange</button>

         <button 
          onClick={() => setColor ("olive")}
         className="outline-none px-4 py-1 rounded-full text-white shadow-md"
        style={{backgroundColor: "olive"}}>olive</button>

        <button 
          onClick={() => setColor ("grey")}
         className="outline-none px-4 py-1 rounded-full text-white shadow-md"
        style={{backgroundColor: "grey"}}>grey</button>

        <button 
          onClick={() => setColor ("cyan")}
         className="outline-none px-4 py-1 rounded-full text-white shadow-md"
        style={{backgroundColor: "cyan"}}>cyan</button>

        <button 
          onClick={() => setColor ("purple")}
         className="outline-none px-4 py-1 rounded-full text-white shadow-md"
        style={{backgroundColor: "purple"}}>purple</button>

        <button 
          onClick={() => setColor ("indigo")}
         className="outline-none px-4 py-1 rounded-full text-white shadow-md"
        style={{backgroundColor: "indigo"}}>Indigo</button>

        <button 
          onClick={() => setColor ("black")}
         className="outline-none px-4 py-1 rounded-full text-white shadow-md"
        style={{backgroundColor: "black"}}>black</button>
        
        
        
       </div>
    </div>
    </div>
  )
}
export default App