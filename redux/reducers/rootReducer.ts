import { combineReducers  } from "@reduxjs/toolkit";

import todoReducer from './todoReducer'


let rootReducer = combineReducers({
    todoState : todoReducer
})


export default rootReducer