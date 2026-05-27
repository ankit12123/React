import Input from '../Input/Input.js';
import Heading from '../Heading/heading.jsx';
import Para from '../Paragraph/Paragraph.jsx';
// import { Div } from './Input.js';
import Button from '../button/button.jsx';
import Card from '../Card/Card.js';
import Image from '../Image/Image.jsx';

import './rememberbox.css';






function Login() {
  return (
    <>

      <Card id="container1">
        

          
          < Image/>
          <Heading  text='LOGIN' id='header1' />
          <Input  type='text' text=' 👤    Username' class="inp" /> 
          <Input  type='password' text=' 🔒    Password'  class="inp" />  
          
          <div className='rememberbox'>
          <Input  type='checkbox' class="inp" />
          
          <Para id='remember' text='Remember me' />
          </div>
          
          <Button id="btn" name="LOGIN"  class="btn"/>
          <Para id="forget" text="Forget Username / Password? " />
        
      </Card>

    


    </>
  );
}

export default Login;