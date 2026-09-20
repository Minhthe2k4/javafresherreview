import React from 'react'
import { FaTachometerAlt } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { adminNavigation } from '../../utils/index.js';


//isProfileLayout is a prop that is passed to the Sidebar component. It is used to determine whether the sidebar is being rendered in the profile layout or not. 
// If it is true, then the sidebar will be rendered in the profile layout, otherwise it will be rendered in the default layout.
const Sidebar = ({isProfileLayout = false}) => {

    const pathName = useLocation().pathname;

    const { user } = useSelector((state) => state.auth);

    const sideBarLayout = adminNavigation
    
  return (
    //flex grow helps the sidebar to take up the remaining space in the flex container, 
    // flex-col arranges the child elements in a column, gap-y-7 adds vertical spacing between the child elements, and overflow-y-auto enables vertical scrolling if the content exceeds the height of the container.
    <div className="flex grow flex-col gap-y-7 overflow-y-auto bg-custom-gradient px-6 pb-4">
        {/* shrink-0 prevents the sidebar from shrinking when the container is resized,
         h-16 sets the height of the sidebar to 16 units, gap-x-3 adds horizontal spacing between the child elements,
        and pt-2 adds padding to the top of the sidebar. */}
        <div className='flex h-16 shrink-0 gap-x-3 pt-2'>
            <FaTachometerAlt className='h-8 w-8 text-indigo-500' />
            <h1 className='text-white text-xl font-bold'>
                Admin Panel
            </h1>
        </div>

        {/* flex-1 makes the nav take up the remaining space in the flex container */}
        <nav className='flex flex-1 flex-col'>
            <ul role="list" className='flex flex-1 flex-col gap-y-7'>
                <li>
                    <ul role="list" className='-mx-2 space-y-4'>
                        {sideBarLayout.map((item) => (
                            <li key={item.id}>
                                <Link to={item.href}
                                    className={`${pathName === item.href ? 'bg-indigo-800 text-white' : 'text-gray-400 hover:text-white hover:bg-indigo-800'}
                                        group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold`}>
                                    <item.icon className="text-2xl" />
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </li>
            </ul>
        </nav>
    </div>
  )
}

export default Sidebar