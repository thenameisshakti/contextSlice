import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../slicer/TodoSlicer.jsx";

export const store = configureStore({
    reducer: todoReducer
});
