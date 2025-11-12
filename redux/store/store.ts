import { configureStore } from "@reduxjs/toolkit";
import rootReducer from '@/redux/reducers/rootReducer'
import { ST } from "next/dist/shared/lib/utils";

const Store = configureStore({
    reducer : rootReducer
})

export default Store