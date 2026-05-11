import { calculateInvestmentResults } from "./util/investment";
import { formatter } from "./util/investment";

const Results = ({input})=>{
     const resultData = calculateInvestmentResults(input);
    console.log(resultData);
return(
   <div>
    <h1 className="center"> Results</h1>
    <table id="result">
        <thead>
            <tr>
                <th>
                Year
                </th>
                <th>
                Interest Earned
                </th>
                <th>
                Investment Value
                </th>
                <th>
                Annual Investment
                </th>
            </tr>
             </thead>
            <tbody>
                {resultData.map((result)=> {
                    return(
                    <tr key={result.interest}>
                        <td>
                            {result.year}
                        </td>
                        <td>
                            {formatter.format(result.interest)}
                        </td>
                        <td>
                            {formatter.format(result.valueEndOfYear)}
                        </td>
                        <td>
                            {formatter.format(result.annualInvestment)}
                        </td>
                    </tr>)
                })}
               
            </tbody>
    </table>
   </div>

)
}

export default Results;