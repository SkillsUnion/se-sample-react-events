import { useState } from "react";
import Button from "./Button";
import Input from "./Input";

function Counter() {
  const [count, setCount] = useState(0);
  const [discount, setDiscount] = useState(0);

  const [name, setName] = useState('Banana');
  
  /** Part 4 - Capture input field and display it on the heading */ 
  // const name = "Banana";
  const price = 2.99;

  const handlePlus = () => {
    
    /** Long form of writing Higher Order Function (HOF)   */
    
    // const myFunc = (prevCount) => {
    //   let count = prevCount + 1;
    //   if (count >= 5) {
    //     setDiscount(20)
    //   }
    //   return count;
    // }   
    // setCount(myFunc);
    
    setCount((prevCount) => {
      let c = prevCount + 1;
      if (c >= 5) {
        setDiscount(20)
      }
      return c;
    })
    
  };
  const handleMinus = () => {
    setCount((prevCount) => {
      let c = prevCount - 1;
      if (c < 5) {
        setDiscount(0);
      }
      return c;
    });
  };

  const handleCounterChange = (value) => {
    setName(value);
  }

  /** In normal usage, React events are passed on to children components as props 
   * with the same name as the primitive React event (e.g. onClick, onChange, etc)
   * For the sake clarity, the event props are appended with the suffix Props 
   * (e.g. onClickProps) to differentiate between props and events.  
  */
  
  return (
    <>
      <h2>{name}</h2>
      <Button label='-' onClickProp={handleMinus} />
      <span>{count}</span>
      <Button label='+' onClickProp={handlePlus} />
      <h2>{`$ ${price}`} each</h2>
      <h3>{`Discount: ${discount}%`}</h3>
      <Input label='Product' onChangeProp={handleCounterChange}/>
    </>
  );
}
export default Counter;
