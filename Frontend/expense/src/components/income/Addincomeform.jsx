import React, { useState } from 'react'
import Input from '../Inputs/Input'

const Addincomeform = ({onaddincome}) => {

    const [income,setincome]=useState({
        source:"",
        amount:"",
        date:"",
        icon:"" 
    })
    
    // Function to handle dynamic state updates
    const handlechange = (key, value) => {
        setincome({...income, [key]: value})
    }
    
    // --- Start of JSX ---
    return (
        <div>
            {/* Income Source Input */}
            <Input
            value={income.source}
            // Correct: Stores text value directly
            onChange={({target}) => handlechange("source", target.value)}
            label="income source"
            type="text"        
            />

            {/* Income Amount Input - FIX APPLIED HERE */}
            <Input
            value={income.amount}
            // FIX: DO NOT convert to Number(target.value) here if the initial state is "". 
            // Just use target.value to allow typing, then convert when you validate/submit.
            onChange={({target}) => handlechange("amount", target.value)}
            label="income amount"
            type="number"        
            />


            {/* Date Input - Type changed to 'date' and key is correct */}
            <Input
            value={income.date}
            // Correct: Stores text value directly (which will be a yyyy-mm-dd string)
            onChange={({target}) => handlechange("date", target.value)} 
            label="date"
            type="date" 
            />

            <div className="flex justify-end mt-6">
                <button
                    type="button"
                    className="add-btn add-btn-fill"
                    onClick={() => onaddincome(income)}
                >
                    Add Income
                </button>
            </div>
        </div>
    )
}

export default Addincomeform