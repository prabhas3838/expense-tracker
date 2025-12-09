import React from 'react'

const Modal = ({children,isopen,onclose,title}) => {
  // CRITICAL: The modal must be conditionally rendered, 
  // otherwise the user will not be able to interact with the dashboard.
  if (!isopen) return null; 

  return (
    // Backdrop/Overlay (Fixed, full screen, semi-transparent black overlay)
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50'>
        
        {/* Modal Content Container (Centered box, white background) */}
        <div className='bg-white rounded-lg shadow-xl max-w-md w-full m-4'>
            <div className=''>
                
                {/* Modal Header */}
                <div className='flex justify-between items-center p-4 border-b border-gray-200'>
                    
                    {/* Title */}
                    <h3 className='text-xl font-semibold text-gray-800'>
                        {title}
                    </h3>

                    {/* Close Button */}
                    <button 
                        type='button' 
                        className='text-gray-400 hover:text-gray-600 transition-colors p-2' 
                        onClick={onclose}
                    >
                        X
                    </button>
                </div>
                
                {/* Modal Body (where children content will go) */}
                <div className='p-6'>
                    {children}
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default Modal