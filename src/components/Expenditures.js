import { useState } from "react";

const Expenditures =()=>{
    const [inputField, setInputField] = useState({expenditure:"", cost:"", usedFor:""});
    const [dataSave, setDataSave]=useState([])
    const submitExpenditure = async(e)=>{
        e.preventDefault();
        const expenditureData = {
            expenditure:inputField.expenditure,
            cost:inputField.cost,
            usedFor:inputField.usedFor,
        }

        const sendData = await fetch('http://localhost:8080/api/expenditure', {
            headers:{"Content-Type":"application/json"},
            method:"post",
            body:JSON.stringify(expenditureData)
        })
        const data = await sendData.json();
        
        return setDataSave(data);
    }
    return(
        <div className="md:flex  md:pl-16">
        <div className="md:w-96 md:h-96 border-b-4 border-sky-500  md:pb-4 rounded-md">
            <h1 className="md:bg-sky-500 md:p-4 text-white md:font-bold text-2xl  text-center rounded-t-md">Expenditures Form: </h1>
            <form onSubmit={submitExpenditure} className="md:flex md:flex-col md:gap-6 text-lg  md:pl-6 md:pr-6">
                
                <div className="md:flex md:gap-10 md:pt-4 md:p-2">
                    <h1 className="">Cost Tshs: </h1>
                    <input name={inputField.cost} onChange={(e)=>setInputField({...inputField, cost:e.target.value})} className="md:w-32 bg-transparent md:border-none md:outline-none" type="number" />
                </div>
                <div className="md:flex md:gap-8 md:pt-8 md:p-2">
                    <h1 className="">Description: </h1>
                    <input name={inputField.expenditure} onChange={(e)=>setInputField({...inputField, expenditure:e.target.value.toLocaleUpperCase()})} className="md:w-full bg-transparent md:border-b-2 md:outline-none md:border-sky-500" type="text" />
                </div>
                <div className="md:flex md:gap-6 md:pt-4 md:p-2">
                    <h1 className="">Ependiture: </h1>
                        <select name={inputField.usedFor} onChange={(e)=>setInputField({...inputField, usedFor:e.target.value.toLocaleUpperCase()})} className="md:bg-transparent md:p-2 md:w-full">
                            <option value>........... Select ...........</option>
                            <option value="bundle">Bundles</option>
                            <option value="food">Food</option>
                            <option value="rent">Rent</option>
                            <option value="water">Water</option>
                            <option value="transport">Transport</option>
                            <option value="television">Television</option>
                            <option value="electricity">Electricity</option>
                            <option value="other">Other</option>
                        </select>
                </div>
    
                <button className="md: w-32 mx-auto md:bg-sky-500 p-2 text-white md:rounded-full">Submit</button>
            </form>
            
        </div>
            <div className="md:pl-8">
                 <ul className="md:flex gap-4 bg-sky-500 text-white">
                    <li className="md:basis-10 text-center">S/N:</li>
                    <li className="md:basis-20">Description:</li>
                    <li className="md:basis-20">Payments (Tshs.): </li>
                    <li className="md:basis-48">Payments For: </li>
                    <li className="md:basis-48">Date of Payments:</li>
                 </ul>
                    {dataSave.map((items)=>(
                        <ul className="md:flex gap-4 odd:bg-slate-200 even:bg-slate-300">
                            <li className="md:basis-10 text-center">{items.id} </li>
                            <li className="md:basis-20">{items.description} </li>
                            <li className="md:basis-20">{items.amount} </li>
                            <li className="md:basis-48">{items.category} </li>
                            <li className="md:basis-48">{items.created_at} </li>
                         </ul>

                    ))}
                   
                    
                
            </div>
        </div>
    )
}

export default Expenditures;