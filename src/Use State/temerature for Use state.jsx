import { useState } from "react";
import { Input } from "../Component/Input/Input";

function Convertor(){
    const [Cvalue , setCvalue] = useState(Cval);
    function Chnge(){
        setCvalue();
    }
    const [Fvalue,setFvalue] = useState(Fval);
    function Cvt(){
        setFvalue(Cval* 9/5) + 32;
    }
    return(
        <>
          
        </>
    )
}
//export default Convertor;