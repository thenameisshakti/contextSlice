import { createSlice, nanoid } from "@reduxjs/toolkit";


const initialState = {
    todos: [
        {
            id: "abcdefgh",
            text: "this is default todo"
        }
    ]
}

export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            console.log(action, "this is aciton in addition of the todo")
            const todo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)
        },
        removeTodo: (state, action) => {

            console.log(action , "this is action in removal of the todo")
            state.todos = state.todos.filter((td) => td.id !== action.payload )
        }
    }
})

export const {addTodo, removeTodo} = todoSlice.actions
export default todoSlice.reducer