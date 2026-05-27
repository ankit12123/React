import Card from "../Card/Card";
import Button from "../button/button";
import Input from "../Input/Input";
import { useState } from "react";


function Calculator(){

    
    const [input,setInput] = useState("");
    
    const Addchange = (value)=> {
        setInput(input+value);
    }
    return(
        <>
        <Card id="calcontainer">
            <Card id="calcard">
                        <Input class="calDisplay" /> 
                        
                        <Button class="calBtnRED" name="AC"/>
                        <Button class="calBtnRED" name="DEL"/>

                        <Button class="calBtnYELLOW" name="%"/>
                        <Button class="calBtnYELLOW" name="/"/>

                        <Button class="calBtnNUMBERS" name="7"/>
                        <Button class="calBtnNUMBERS" name="8"/>
                        <Button class="calBtnNUMBERS" name="9"/>
                        <Button class="calBtnYELLOW" name="*"/>

                        <Button class="calBtnNUMBERS" name="4"/>
                        <Button class="calBtnNUMBERS" name="5"/>
                        <Button class="calBtnNUMBERS" name="6"/>
                        <Button class="calBtnYELLOW" name="-"/>

                        <Button class="calBtnNUMBERS" name="1"/>
                        <Button class="calBtnNUMBERS" name="2"/>
                        <Button class="calBtnNUMBERS" name="3"/>
                        <Button class="calBtnYELLOW" name="+" onclick={Addchange}/>


                        <Button class="calBtnNUMBERSZERO" name="0"/>
                        <Button class="calBtnNUMBERS" name="."/>
                        <Button class="calBtnGREEN" name="="/>

            </Card>
        </Card>
        
        </>
    )
}
export default Calculator;