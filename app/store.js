import counterSlice from "./redux/counterSlice";
import {configureStore} from '@reduxjs/toolkit';
export const store = configureStore({
    reducer: {
        counter: counterSlice
    }
});