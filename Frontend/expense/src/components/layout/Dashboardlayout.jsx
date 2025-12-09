import React, { useContext } from 'react'
import { UserContext } from '../../context/Usercontext'
import Navbar from '../layout/Navbar'
import Sidemenu from "../layout/Sidemenu"

const Dashboardlayout = ({children,activemenu}) => {
  const {user}=useContext(UserContext)

  return (
    <div>
      <Navbar activemenu={activemenu}/>
      {user && (
        <div className='flex'>
          <div className='max-[1080px]:hidden'>
            <Sidemenu activemenu={activemenu}/>
          </div>

          {/* moved the title into the main content area so layout stays correct */}
          <div className='grow mx-5'>
            <p>Dashboard</p>
            {children}
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboardlayout
