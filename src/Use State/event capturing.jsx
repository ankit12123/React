import { useState } from "react";

function Takinput(){

    const[valuee, setValuee]=useState('');

    function handleChange(event){
            console.log(event.target.value);

            setValuee(event.target.value);
    }

    return(
        <>
        <input type="text" value={valuee} onChange={handleChange} />
        <p>{valuee}</p>
        </>
    );

}
export default Takinput;