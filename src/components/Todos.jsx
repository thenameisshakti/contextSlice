import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBan } from "@fortawesome/free-solid-svg-icons";
import { useSelector,useDispatch } from 'react-redux'
import {removeTodo } from '../slicer/TodoSlicer.jsx'

function Todos() {
    const todos = useSelector(state => state.todos)
    console.log(todos)
    const dispatch = useDispatch()


    return (
    <>
    
    <ul className="list-none grid grid-cols-1 w-[55%]">
        {todos.map((todo) => (
          <li
            className="mt-4 flex justify-between items-center bg-gray-800 p-3 m-4 rounded"
            key={todo.id}
          >
            <div className='text-white pr-5'>{todo.text}</div>
            <button
             onClick={() => dispatch(removeTodo(todo.id))}
              className="text-white bg-red-500 border-0 py-1 px-4 focus:outline-none hover:bg-red-600 rounded text-md"
            >
            <FontAwesomeIcon icon={faBan} /> 
            </button>
          </li>
        ))}
      </ul>
    </>
  )

}

export default Todos