import { useState } from "react";

const Input = ({userInput, setUserInput, handleChange})=>{

    return(
        <section id="user-input">
        <div className="input-group">
            <p>
                <label>Initial Investment</label>
                <input type="number" id="initialInvestment" name="initialInvestment" required value={userInput.initialInvestment} onChange={(e)=>handleChange(e)}/>
            </p>    
         
            <p>
                <label>Annual Investment</label>
                <input type="number" id="annualInvestment" name="annualInvestment" required value={userInput.annualInvestment} onChange={(e)=> handleChange(e)}/>
            </p>
        
        </div>
         <div className="input-group">
            <p>
                <label>Expected Return</label>
                <input type="number" id="expectedReturn" name="expectedReturn" required value={userInput.expectedReturn} onChange={(e)=>handleChange(e)}/>
            </p>
        
            <p>
                <label>Duration </label>
                <input type="number" id="duration" name="duration" required value={userInput.duration} onChange={(e)=>handleChange(e)}/>
            </p>
        
        </div>
        </section>
        

    )
}
export default Input;