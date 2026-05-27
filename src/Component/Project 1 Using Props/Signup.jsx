import Input from '../Input/Input.js';
import Heading from '../Heading/heading.jsx';
import Para from '../Paragraph/Paragraph.jsx';
// import { Div } from './Input.js';
import Button from '../button/button.jsx';
import Card from '../Card/Card.js';



function Signup() {
  return (
    <>

   

      <Card id="container2">
       
          <Heading  text='SIGN UP' id='header2' />
          <Input id="inp" type='text' text=' 👤    Username' class="inp" /> 
          <Input id="inp" type='e-mail' text=' ✉      E-mail'  class="inp" />  
          <Input id="inp" type='password' text=' 🔒    Password' class="inp"  />  
          <Input id="inp" type='password' text=' 🔒    Confirm Password' class="inp" />  

          <Button id="btn2" name="CREATE ACCOUNT"  class="btn" />
          <Para id="para" text="Already have an account? Login here!  " />
        
      </Card>


    </>
  );
}

export default Signup;