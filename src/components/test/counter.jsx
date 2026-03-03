import { useState } from "react";
function Counter() {
  const [count,setCount] = useState(0)
  const [qty,setQty] = useState(1)
  const [likes,setLikes] = useState(0)
  return <>
  <button onClick={() => setCount(count + 1)}>
    Count {count}
  </button>
  <hr/>
  <div>
  <button onClick={()=>setQty(qty - 1)}>-</button>
  <h5>Quantity {qty}</h5>
  <button onClick={()=>setQty(qty + 1)}>+</button>
  </div>
  <hr/>
  <button onClick={()=>setLikes(likes +1)}>{likes}💗's</button>

  </>;
}
export default Counter;
