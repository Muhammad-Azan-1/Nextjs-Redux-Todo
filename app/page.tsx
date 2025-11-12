// components
import TodoContainer from "@/Components/TodoContainer/TodoContainer";

// others
import Image from "next/image";


export default function Home() {

  return (
    <>
   <div className="bg-white w-[600px] p-[30px] h-[600px] rounded-2xl">
    <div className="flex items-center gap-x-3">
      <h1 className="text-4xl font-poppins font-extrabold">To-Do List</h1>
    <Image src={'/to-do-list.png'} alt="Todo Image" width={80} height={80}/>
    </div>

    <TodoContainer />
    
   </div>

    </>
  );
}
