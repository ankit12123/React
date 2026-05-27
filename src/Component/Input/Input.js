// let Input = () => 
//    // return ( 
//      < input type="text" /> ; 
//      <p> My Input box</p> ;
    
    
//    // );




//  export const Div = (props) => <div id={props.id} >{props.text}</div>;

import "./Input.css";

 const Input = (props) => <><br></br>< input  className={props.class} type={props.type} placeholder={props.text} value={props.value} onChange={props.onChange}/> </>
 export default Input;



   


  