'use client';

import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from '../redux/counterSlice';

const Counter = () => {
//   const count = useSelector((state: any) => state?.counter?.value);

const handleIncrement = () => {
    console.log("increment button clicked");
  };
  return (
    <div>
      <h1>Counter</h1>
      

      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={ handleIncrement}>
        Increment 
      </button>
{/* 
      <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded" onClick={() => dispatch(decrement())}>
        Decrement
      </button> */}
    </div>
  );
};

export default Counter;