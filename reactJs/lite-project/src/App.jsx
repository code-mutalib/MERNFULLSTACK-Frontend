import React from 'react'
import Card from './Card';
import 'bootstrap/dist/css/bootstrap.min.css'; //importing bootstrap css
// import Button from 'react-bootstrap/Button'; //importing Button component from react-boostrap  
// import Alert from 'react-bootstrap/Alert';
import {Button,Alert} from 'react-bootstrap';  //If you want to import multiple components you can do it like this
import CloseButton from 'react-bootstrap/CloseButton';
import Dropdown from 'react-bootstrap/Dropdown';

const App = () => {
  let name = "Sonu";
  let age = 19;
  return (
    <>
      <h1>Hello!</h1>
      <p>His name is {name} </p>
      <p>His age is {age} </p>
      <Card></Card>
      <Button variant='danger'>Danger</Button> {/* Using Bootstrap Button component */}
      {/* You can use various Bootstrap components similarly */}
      {/* To use react Bootstrap you need to install the thrid party npm utility*/}
      <Alert variant='danger'>Alert</Alert>
      <CloseButton></CloseButton>
      <Dropdown>Dropdown Button</Dropdown>
    </>
  )
}

export default App