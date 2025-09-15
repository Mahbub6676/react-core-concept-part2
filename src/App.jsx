import Counter from './counter';
import './App.css'
import Batsman from './batsman';

function App() {

  function handleClick(){
    alert("clicked");
  }

  const handleClick3 = () => {
    alert("clicked 3");
  }

  const handleAdd5 = (num) =>{
    const newNum = num + 5;
    alert(newNum);
  }

  return (
    <>

      <h3>Vite + React</h3>

    <Batsman></Batsman>

    <Counter></Counter>

      {/* <button onclick="handleClick()">click me</button> */}
      <button onClick={handleClick}>click me</button>
      <button onClick={function handleClick2(){
        alert("click me 2")
      }}>click me2</button>
      <button onClick={handleClick3}>click me3</button>
      <button onClick={() => {alert('click 4')}}>click me4</button>

      <button onClick={() => handleAdd5(5)}>click add 5</button>
    </>
  )
}

export default App
