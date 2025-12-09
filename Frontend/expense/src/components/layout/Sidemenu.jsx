import React, { useContext } from 'react'
import { SIDE_MENU_DATA } from '../../utils/data'
import { UserContext } from '../../context/Usercontext'
import { useNavigate } from 'react-router-dom'

const Sidemenu = ({ activemenu }) => {
  const { user, clearuser } = useContext(UserContext)
  const navigate = useNavigate()

  const handleclick = (route) => {
    if (route === "logout") {
      handlelogout()
      return
    }
    navigate(route)
  }

  const handlelogout = () => {
    localStorage.clear()
    clearuser()
    navigate("/login")
  }

  return (
    <aside className="w-64 bg-white border-r min-h-screen p-4">
      <div className="flex flex-col items-center gap-3 mb-6">
        {user?.profileimageurl ? (
          <img
            src={user?.profileimageurl || ""}
            alt="profileimage"
            className="w-24 h-24 rounded-full object-cover border"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 border">
            {/* placeholder */}
            <span className="text-sm">No Image</span>
          </div>
        )}

        <h5 className="text-sm font-semibold text-gray-800">
          {user?.fullname || ""}
        </h5>
      </div>

      <nav className="flex flex-col gap-2">
        {SIDE_MENU_DATA.map((item, index) => {
          const isActive = activemenu === item.label
          return (
            <button
              key={`menu_${index}`}
              onClick={() => handleclick(item.path)}
              className={`w-full flex items-center gap-4 text-sm px-3 py-2 rounded transition-colors justify-start
                ${isActive ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700 hover:bg-gray-100'}
              `}
            >
              {/* icon */}
              {item.icon ? (
                <item.icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-gray-500'}`} />
              ) : (
                <span className="w-5 h-5" />
              )}

              {/* label */}
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidemenu
