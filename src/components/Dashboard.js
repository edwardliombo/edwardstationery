import { GiArchiveRegister } from "react-icons/gi";
import { FaCloudMoon, FaHandHoldingDollar } from "react-icons/fa6";
import { AiOutlineAccountBook} from "react-icons/ai";
import { FaUserTie } from "react-icons/fa";
import { LiaCoinsSolid } from "react-icons/lia";
import { CiLogout } from "react-icons/ci";
import { AiOutlineProduct } from "react-icons/ai";
import Sales from "./Sales";
import Expenditures from "./Expenditures";
import Products from "./Products";
import Lipa from "./Lipa";
import Records from "./Records";
import RegistrationForm from "./RegistrationForm";
import { useState } from "react";
import { useLocation } from "react-router-dom";

const Dashboard = ()=>{
    const[components, setComponents]=useState()
    const location = useLocation();
    const{dataStored}=location.state || {}
    
    const handleClick = (event)=>{
        switch (event) {
            case 'sales':
                setComponents(<Sales />)
                break;
            case 'records':
                setComponents(<Records />)
                break;
            case 'registration':
                setComponents(<RegistrationForm />)
                break;
            case 'products':
                setComponents(<Products />)
                break;
            case 'expenditure':
                setComponents(<Expenditures />)
                break;
            case 'lipa':
                setComponents(<Lipa />)
                break;
            default:
                break;
        }
    }

    const date = new Date();
    const hours = date.getHours();
    let message = ""
    if(hours<12){
       message = "Good Morning";
    }else if(hours<18){
        message="Good Afternoon";
    }else{
        message="Good night";
    }
 
    return(
        <div className="md:flex md:w-full">
            <section className="md:basis-48 md:flex-4 md:bg-sky-500 md:h-screen">
                <div className="md:flex md:flex-col md:gap-4 md:pt-8 md:pb-4 ">
                    <FaUserTie className="md: text-8xl md:text-white md:mx-auto md:border-2 md:border-white md:rounded-full" />
                    <h1 className="md:text-white md:text-lg md:text-center">{dataStored} </h1>
                </div>
                    <ul className="md:flex md:flex-col md:gap-5 md:p-6 md:pt-8 md:pb-14 ">
                        <li onClick={()=>handleClick('sales')} className="md:flex md:text-white md:gap-2"><LiaCoinsSolid className="md:text-3xl md:text-white " />Sales</li>
                        <li onClick={()=>handleClick('records')}  className="md:flex md:text-white md:gap-2"><AiOutlineAccountBook className="md:text-3xl md:text-white " />Sales Records</li>
                        <li onClick={()=>handleClick('registration')}  className="md:flex md:text-white md:gap-2"><GiArchiveRegister className="md:text-3xl md:text-white " />Registration</li>
                        <li onClick={()=>handleClick('products')}  className="md:flex md:text-white md:gap-2"><AiOutlineProduct className="md:text-3xl md:text-white " />Madeni</li>
                        <li onClick={()=>handleClick('lipa')}  className="md:flex md:text-white md:gap-2"><AiOutlineProduct className="md:text-3xl md:text-white " />Madeni List</li>
                        <li onClick={()=>handleClick('expenditure')}  className="md:flex md:text-white md:gap-2"><FaHandHoldingDollar className="md:text-3xl md:text-white " />Expenditures</li>
                    </ul>
                <div className="md:flex md:flex-col md:gap-4 md:pt-4 md:pb-4 md:pl-5">
                    <ul>
                        <li className="md:flex md:text-white md:gap-2"><CiLogout className="md:text-3xl md:text-white " />Logout</li>
                    </ul>
                </div>
            </section>
            <section className="md:flex-1 md:w-full md:h-screen">
                 <div className="flex justify-end ">
                    <div className="md:flex bg-sky-500 p-2 gap-3 px-8 items-center">
                        <FaCloudMoon className="text-5xl text-white"  />
                        <h1 className=" text-white text-lg font-bold
                     ">{message} </h1>
                    </div> 
                </div>
                <div className="md:mx-auto md:my-auto">
                    {components}
                </div>
              
            </section>
        </div>
    )

}

export default Dashboard;