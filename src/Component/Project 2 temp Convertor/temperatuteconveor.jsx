import Card from "../Card/Card";
import Heading from "../Heading/heading";
import Input from "../Input/Input";

import { useState } from "react";

function Temperature(){
    
    const [celcius,setCelcius] = useState();
    const [fehrenheit,setFehrenheit] = useState();
    const [kelvin,setKelvin] = useState();

    
    function CelciusChange(cel) {
        const Cvalue = (cel.target.value);
        // setCelcius(Cvalue);
         setFehrenheit ((Cvalue * 9 / 5) + 32);
         setKelvin(Cvalue + 273.15);
    }
    function FehrenheitChange(feh) {
      const Fvalue = (feh.target.value)
            //setFehrenheit(Fvalue);
            setCelcius((Fvalue - 32) * 5 / 9);
             setKelvin((Fvalue-32) * 5 / 9 + 273.15);
    }
    function Kelvinchange(kel){
          const Kvalue = (kel.target.value)
          setCelcius(Kvalue - 273.15);
          setFehrenheit((Kvalue - 273.15) * 9 / 5 + 32);
    }
    
    return(
    <>
    <Card id="tempcontainer">
        <Card id="tempcard">
                < Heading id="tempHeader" text="Temperature Convertor"/>
               
                <Input class='Input' type='text' text='Enter tempeaure in Celcius' value={celcius} onChange={CelciusChange} />
                
                <Input class='Input' type='text' text='Enter tempeaure in Fahrenheit' value={fehrenheit} onChange={FehrenheitChange} />

                <Input class='Input' type='text' text='Enter tempeaure in Kelvin' value={kelvin} onChange={Kelvinchange} />
                {/* <Button id='btn' onClick={CelciusChange} name='Change' /> */}

         </Card>
     </Card>
    </>
    )
}
export default Temperature;



// import { useState } from "react";









// function Temperature() {

//     const [Celcius, setCelcius] = useState();

//     const [Fehrenheit, setFehrenheit] = useState();
//     // const[Kelvin,setKelvin] = useState();

//     function CelciusChange(cel) {
//         const Cvalue = (cel.target.value)
//       //  setCelcius(Cvalue);
//         setFehrenheit ((Cvalue * 9 / 5) + 32);
//         // setKelvin(Cvalue + 273.15);
//     }
//     function FehrenheitChange(feh) {
//        const Fvalue = (feh.target.value)
//       //  setFehrenheit(Fvalue);
//         setCelcius((Fvalue - 32) * 5 / 9);
//         // setKelvin((Fvalue-32) * 5 / 9 + 273.15);
//     }
//     // function Kelvinchange(kel){
//     //     const Kvalue = (kel.target.value)
//     //     setCelcius(Kvalue - 273.15);
//     //     setFehrenheit((Kvalue - 273.15) * 9 / 5 + 32);

//     // }

//     return (
//         <>
//             <Card id='tempCard'>
//                 < Heading id="tempHeader" text="Temperature Convertor"/>
               
//                 <Input id='inp' type='text' text='Enter tempeaure in Celcius' value={Celcius} onChange={CelciusChange} />
                
//                 <Input id='inp' type='text' text='Enter tempeaure in Fahrenheit' value={Fehrenheit} onChange={FehrenheitChange} />
//                 {/* <Input id='inp' type='text' text='Enter tempeaure in Kelvin' value={Kelvin} onChange={Kelvinchange} /> */}
//                 {/* <Button id='btn' onClick={CelciusChange} name='Change' /> */}

//             </Card>
//         </>

//     )
// }
// export default Temperature;
