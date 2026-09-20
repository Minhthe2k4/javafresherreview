
import { Description, Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import React from 'react'


//children is a special prop that allows you to pass components or elements as content to the modal. It enables you to customize the content of the modal dynamically based on the parent component's needs.
const AddressInfoModal = ({ open, setOpen, children}) => {
  return (
    <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
        {/* The backdrop, rendered as a fixed sibling to the panel container */}
        <DialogBackdrop className="fixed inset-0 bg-black/30" />

        {/* Full-screen container to center the panel */}
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          {/* The actual dialog panel  */}
          <DialogPanel className="max-w-lg space-y-4 bg-white p-12">
            <div className="px-6 py-6">
                {children}
            </div>
          </DialogPanel>
        </div>
      </Dialog>
  )
}

export default AddressInfoModal