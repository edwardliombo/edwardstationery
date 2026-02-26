import { useEffect, useState } from "react";

const Lipa = ()=>{
  const [lipaObject, setLipaObject] = useState([])
  const [input, setInput]=useState(0)

  const lipaUpdated = async(id)=>{
    const numba = Number(input) 
    const updatedFetch = await fetch('http://localhost:8080/api/list/list_total/lipa', {
      headers:{'Content-Type':'application/json'},
      method:'POST',
      body:JSON.stringify({id:Number(id),input:numba})
    })
    return updatedFetch;
  }

  /////////////////
  const getLipa = async()=>{
    const data = await fetch('http://localhost:8080/api/list',{
      headers:{'Content-Type':'application/json'},
      method:'POST'
    } 
    )

    const result = await data.json();
    setLipaObject(result)
    console.log(result)
  }

  const getTotal =async(jina)=>{
    const totalRes = await fetch('http://localhost:8080/api/list/list_total',{
      headers:{'Content-Type':'application/json'},
      method:'POST',
      body:JSON.stringify({jina})
    })
    const res=await totalRes.json()
    const tot = res.totalresult;
    alert(tot[0].total)
  }

  useEffect(()=>{
    getLipa()
  },[])

    return (
      <section className="w-[90%] mx-auto">
        <ul>
          <h1 className="p-4 mt-4 bg-sky-500 text">LIST YA WADAIWA STATIONERY:</h1>
          {lipaObject.map((items)=>(
            <ul key={items.id} className="flex gap-8 m-1 odd:bg-blue-100">
              <li className="w-[2%] text-center">{items.id} </li>
              <li className="w-[25%]">{items.jina} </li>
              <li className="w-[35%]">{items.maelezo} </li>
              <li className="w-[2%]">{items.idadi} </li>
              <li className="w-[2%]">{items.tshs} </li>
              <li className="w-[5%]">{items.jumla} </li>
              <li className="w-[10%]">{items.tarehe} </li>
              <li><button onClick={()=>getTotal(items.jina)}>Details</button></li>
              <li className="flex gap-2">
                <h1>Lipa:</h1>
                <input type="number" onChange={(e)=>setInput({...input, jumla:e.target.value})}  className="w-32" />
                <button onClick={()=>lipaUpdated(items.id)} className="bg-sky-500 p-1 rounded-md">Pay</button>
              </li>
            </ul>
          ))}
       </ul>
        
      </section>
  );
};
export default Lipa;