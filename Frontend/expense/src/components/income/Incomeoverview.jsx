import React, { useEffect, useState } from 'react'
import { LuPlus } from 'react-icons/lu'
import { prepareIncomeBarChartData } from '../../utils/helper'
import CustomBarChart from '../charts/CustomBarChart'



const Incomeoverview = ({transactions,onaddincome}) => {
    const [chartdata,setchartdata]=useState([])


    useEffect(()=>{
        console.log("transactions received:", transactions) 
        const result=prepareIncomeBarChartData(transactions)
        console.log("prepared chart data:", result)  
        setchartdata(result)

        return ()=>{}
    },[transactions])

  return (
    <div className='card'>

        <div className='flex items-center justify-between'>
            <div className=''>
                <h5 className='text-lg'>
                    Incomeoverview
                </h5>
                <p className='text-xs '> track your earnings and analyse your income</p>

            </div>
           <button onClick={onaddincome}>
            <LuPlus></LuPlus>
            addincome

           </button>
           
           </div>

           <div className='mt-10'>
            <CustomBarChart data={chartdata}/>


        </div>


      
    </div>
  )
}

export default Incomeoverview
