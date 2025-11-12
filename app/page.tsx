

// components
import AddToCart  from "@/Components/AddToCart/AddToCart";
import AllTodos from "@/Components/AllTodos/AllTodos";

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

    <div className="w-full mt-10">
      <AddToCart/>
    </div>

    <div className="w-full mt-5">
    <AllTodos/>
    </div>
    
   </div>

    </>
  );
}
