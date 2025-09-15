import { useState } from 'react'
import Card from './components/Card'
import Popup from './components/Popup'

function App() {

  const [isClicked, setIsClicked] = useState(true);
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);

  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };
  
  const onCardSubmit = (event) =>{
    event.preventDefault()

    if(!validateEmail(email)){
      setError(true);
    }
    else{
      setIsClicked(false);
    }
  };

  const onClickPopuo = () =>{
    setIsClicked(true);
    setError(false);
    setEmail("");
  };

  const getEmail = (value) => {
    setEmail(value);
  }

  return (
    <>
      { isClicked ? 
      <Card handleSubmit={onCardSubmit} getEmail={getEmail} error={error}></Card> : 
      <Popup handleClick={onClickPopuo} email={email}></Popup>}
    </>   
  )
}

export default App
