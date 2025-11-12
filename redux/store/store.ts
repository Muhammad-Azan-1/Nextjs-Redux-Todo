import { configureStore } from "@reduxjs/toolkit";
import rootReducer from '@/redux/reducers/rootReducer'
import { createWrapper } from "next-redux-wrapper";

const Store = configureStore({
    reducer : rootReducer
})

export default Store



