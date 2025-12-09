import React, { useEffect, useState } from 'react'
import Dashboardlayout from '../../components/layout/Dashboardlayout'
import axiosInstance from '../../utils/axiosinstance'
import Incomeoverview from '../../components/income/Incomeoverview'
import { API_PATHS } from '../../utils/apipaths';
import Modal from '../../components/layout/modal'; 

import Input from '../../components/Inputs/Input';
import Addincomeform from '../../components/income/Addincomeform';


const Income = () => {
  const [openaddincomemodal,setopenaddincomemodal]=useState(false)
  const [loading,setloading]=useState(false) // changed to false so initial fetch runs
  const [incomedata,setincomedata]=useState([])
  const [opendeletealert,setopendeletealert]=useState({
    show:false,
    data:null
  })
  const fetchincomedetails=async()=>{
    if (loading) return


    setloading(true)
    try {
      const response = await axiosInstance.get(`${API_PATHS.INCOME.GET_ALL_INCOME}`)
      setincomedata(response?.data?.incomes ?? [])
      console.log(response?.data?.incomes)
      
    } catch (error) {
      // keep minimal: log error
      console.error('fetchincomedetails error:', error)
    } finally {
      setloading(false)
    }
  }

  const handleaddincome=async(income)=>{
    const {source,amount,date,icon}=income

    if(!source.trim()){
      toast.error("source is required")
      return;

    }
    if(!amount || isNaN(amount)|| amount<0){
      toast.error("amount should be a valid integer >0")
      return;
    }

    if(!date){
      toast.error("date is required")
      return;
    }

    try{
      await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME,{source,amount,date,icon})
      setopenaddincomemodal(false)
      toast.success("income added successfully")
      fetchincomedetails();

    }
    catch(error){
      console.error("error adding income");

    }





  }

  const handledeleteincome=async(id)=>{}

  useEffect(()=>{
    fetchincomedetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])


  return (
   <Dashboardlayout activemenu="Income">
    <div className='my-5 mx-auto'>
    <div className='grid grid-cols-1 gap-6'>
      <div className=''>
        <Incomeoverview transactions={incomedata} onaddincome={()=>setopenaddincomemodal(true)}/>
      </div>


    </div>
    <Modal isopen={openaddincomemodal} onclose={()=>{setopenaddincomemodal(false)}} title="add income">

      <Addincomeform onaddincome={handleaddincome}>

      </Addincomeform>

    </Modal>
    </div>

   </Dashboardlayout>
  )
}

export default Income
