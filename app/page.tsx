
import {store }from "./store";
import {Provider} from 'react-redux';

import Counter from "./counter/Counter";
export default function Home() {
  
  return (
   
      // <Provider store={store}>
        <Counter/>
      // </Provider>

   
  );
}
