import { useState } from "react";

function Counter(){
    const [txt,setTxt] = useState(0);
    function Change (){
        setTxt(txt+1);
    }
    return (
    <>
        <p>{txt}</p>
        <button onClick={Change}>Click here </button>
    </>
    )
}
export default Counter;