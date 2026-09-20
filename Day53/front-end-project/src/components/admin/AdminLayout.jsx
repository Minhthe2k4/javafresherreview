import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../shared/Sidebar'
import { Dialog, DialogBackdrop, DialogPanel, TransitionChild } from '@headlessui/react'
import { RxCross1 } from 'react-icons/rx'
import { FaBars } from 'react-icons/fa'

const AdminLayout = () => {

  let [sidebarOpen, setSidebarOpen] = useState(false)


  return (
    <div className="min-h-screen">

        <Dialog open={sidebarOpen} 
            onClose={() => setSidebarOpen(false)} 
            className="relative z-50 lg:hidden">

        
        <DialogBackdrop 
            transition
            className="fixed inset-0 bg-gray-900/80 transition-opacity duration-300 ease-linear data-closed:opacity-0" />

        
                <div className="fixed inset-0 flex">
          {/* The actual dialog panel  */}
          <DialogPanel 
            transition
            className="relative mr-16 flex w-[min(20rem,calc(100%-4rem))] max-w-xs flex-1 transform bg-custom-gradient transition duration-300 ease-in-out data-closed:-translate-x-full">
            <TransitionChild>
                                <div className='absolute -right-13 top-4'>
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        className='-m-2.5'>
                            <span className='sr-only'>Close Sidebar</span>
                            <RxCross1 className='h-6 w-6 text-white' />
                    </button>
                </div>
            </TransitionChild>
            <Sidebar />
          </DialogPanel>
        </div>
      </Dialog>




        {/* inset-y-0 helps to position the sidebar at the top and bottom of the screen */}
        {/* z-50 ensures the sidebar is on top of other elements */}
        <div className='fixed inset-y-0 z-50 hidden w-72 flex-col bg-custom-gradient lg:flex'>
            <Sidebar />
        </div>

        <div className='min-h-screen lg:pl-72'>
            <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className='p-4 text-gray-700 lg:hidden'>
                    <span className='sr-only'>Open Sidebar</span>
                    <FaBars className='h-6 w-6 text-slate-800' />
            </button>
                <main className='p-4'>
                  <Outlet />
                </main>
        </div>
    </div>
  )
}

export default AdminLayout