import React, { useReducer, useState, useEffect } from "react";
import { useLocalStorage } from "./useLocalStorege";
import { useDebounce } from "./useDebounce";

const App = () => {
  const [input, setInput] = useState("");
  const debouncedInput = useDebounce(input, 1000);
  const [storedTodos, setStoredTodos] = useLocalStorage("todos", []);
  const [editingId, setEditingId] = useState(null);

  const initialState = {data: storedTodos,};
  const reducer = (state, action) => {
    switch (action.type) {
      case "add":return { data: [...state.data, action.value] };
      case "delete":return { data: state.data.filter((item) => item.id !== action.id) };
      case "edit":return {
          data: state.data.map((item) =>item.id === action.value.id?
          { ...item, text: action.value.text }: item),};
       default:return state;}};

  const [state, dispatch] = useReducer(reducer, initialState);
  useEffect(() => {setStoredTodos(state.data);}, [state.data, setStoredTodos]);
  const handleSubmit = (e) => {e.preventDefault();

    if (!debouncedInput.trim()) return;
    if (editingId) {
      dispatch({type: "edit",value: { id: editingId, text: debouncedInput },
      });setEditingId(null);}
      else {
      dispatch({type: "add",value: { id: Date.now(), text: debouncedInput },
      });}setInput("");};

  return (
    <form className="m-10" onSubmit={handleSubmit}>
      <div>
        <input value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"className="w-[70%] h-15 bg-transparent ml-40 mt-40 mb-10 placeholder:text-slate-400 text-slate-700 text-lg border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
          placeholder="Type here..."required/>
        <button
          type="submit"
          className="ml-2 h-15 px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-md shadow hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        >{editingId ? "Save" : "Add"}</button>
      </div>

      <ul>
        {state.data.map((todo) => (
        <li key={todo.id}className="flex justify-between items-center mb-2">
            <span className="w-[70%] h-15 ml-40 bg-gray-500 text-white text-lg font-medium pt-2 flex-1 px-2 py-1 rounded">{todo.text}</span>
            <div>
              <button
                className="ml-2 h-15 px-4 py-2 bg-yellow-500 text-white text-sm font-medium rounded-md shadow hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
                type="button"onClick={() => {setInput(todo.text);setEditingId(todo.id);}}>
                Edit
              </button>
              <button
                className="ml-2 h-15 px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-md shadow hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 transition"
                type="button"onClick={() => dispatch({ type: "delete", id: todo.id })}>
                Delete
              </button>

            </div>
          </li>))}
      </ul>
    </form>
  );
};

export default App;
