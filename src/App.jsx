import Header from "./Header";
import Input from "./Input";
import Results from "./Results";
import { useState } from "react";
    

function App() {
  const [userInput, setUserInput] = useState({
        initialInvestment: 10000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10,
    });
  const inputIsValid = userInput.duration>=1;
    function handleChange(e){
        const {name, value} = e.target;
        setUserInput((prevalue)=>{
            return{
            ...prevalue,
            [name]: value,
        };
        }) ;

    }

   
  return (
    <>
    <Header />
    <Input userInput={userInput} setUserInput={setUserInput}  handleChange={handleChange} />
    {!inputIsValid && <p className="center">Please input the valid duration.</p>}
    {inputIsValid && <Results input={userInput}/>}
    </>
  )
}

export default App
