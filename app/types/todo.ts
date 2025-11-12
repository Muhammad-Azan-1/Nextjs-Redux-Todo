
export interface TodoItem {
    id: string; 
    text: string;
    completed: boolean
}


export interface TodoState {
    todo: TodoItem[]; 
    error : {message : null | string , time : number }
}


export interface InputProps {
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
}