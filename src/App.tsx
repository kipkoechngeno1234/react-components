import Alert from "./components/Alert";
import Button from "./components/Button";
import ListGroup from "./components/ListGroup";


function App(){
  
  return (<div> <ListGroup /><Alert> 77 ni numbers</Alert> <Button onClick={() => console.log('Clicked')}>My click</Button></div>);
}

export default App;