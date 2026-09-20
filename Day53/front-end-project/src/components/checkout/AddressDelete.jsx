import { Description, Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { deleteUserAddress } from "../../store/actions";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { FaExclamationTriangle, FaTrash } from "react-icons/fa";

const AddressDelete = ({ setOpen, address, open }) => {

    const dispatch = useDispatch();

    const deleteAddress = (address) => {
        dispatch(deleteUserAddress(address.addressId, toast));
        setOpen(false);
    };

    return (
        <>
        <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
            <DialogBackdrop className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm" />
            <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
                <DialogPanel className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
                    <div className="p-6 sm:p-7">
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                                <FaExclamationTriangle size={20} />
                            </div>

                            <div className="min-w-0">
                                <DialogTitle className="text-lg font-bold text-slate-900">
                                    Delete address?
                                </DialogTitle>
                                <Description className="mt-1 text-sm leading-5 text-slate-500">
                                    This action cannot be undone.
                                </Description>
                            </div>
                        </div>

                        <div className="mt-5 rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-800">
                            Are you sure you want to permanently remove this address?
                        </div>

                        {address?.buildingName && (
                            <p className="mt-4 truncate text-sm text-slate-600">
                                <span className="font-semibold text-slate-800">{address.buildingName}</span>
                                {address.city ? ` - ${address.city}` : ""}
                            </p>
                        )}

                        <div className="mt-7 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={() => deleteAddress(address)}
                                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                            >
                                <FaTrash size={13} />
                                Delete address
                            </button>
                        </div>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
        </>
    );
}

export default AddressDelete