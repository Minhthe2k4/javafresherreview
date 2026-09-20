import {
    FaBuilding,
    FaCheck,
    FaCity,
    FaCode,
    FaGlobe,
    FaMapMarkerAlt,
    FaRoad,
    FaMap,
    FaEdit,
    FaTrash,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { disableAddressSelection, selectUserAddress } from "../../store/actions";
import { useState } from "react";
import AddressDelete from "./AddressDelete";

const AddresssList = ({ addresses, selectedAddress, setSelectedAddress, openAddressModal }) => {
    
    const dispatch = useDispatch();

    const { selectedUserAddress } = useSelector((state) => state.auth); 

    const [open, setOpen] = useState(false);

    const onEditAddress = (address) => {
        setSelectedAddress(address);
        openAddressModal(true);
    };

    

    const onDeleteAddress = (address) => {
        setSelectedAddress(address);
        setOpen(true);
    };

    const onSelectAddress = (address) => {
        dispatch(selectUserAddress(address));
    }


    const onDisableAddressSelection = () => {
        dispatch(disableAddressSelection());
    }

    return (
        <div className="space-y-3">
            {addresses.map((address) => {
                

                return (
                    <div
                        key={address.addressId}
                        onClick={() => {
                            selectedUserAddress !== null ? onDisableAddressSelection() : onSelectAddress(address);
                        }}
                        className={`p-4 rounded-lg border transition-colors cursor-pointer
                            ${selectedUserAddress === address ? "border-blue-600 bg-blue-50" : "border-slate-200 hover:border-blue-600 hover:bg-blue-50"}
                        `}
                    >
                        <div className="flex items-start gap-3">
                            <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors
                                    ${selectedUserAddress === address ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600"}`}
                            >
                                <FaBuilding size={16} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-3">
                                    <h3 className="truncate text-base font-semibold text-slate-800">
                                        {address.buildingName}
                                    </h3>
                                    <div className="flex shrink-0 items-center gap-1.5">
                                        
                                        <button
                                            type="button"
                                            title="Edit address"
                                            aria-label="Edit address"
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                onEditAddress(address);
                                            }}
                                            className="flex h-8 w-8 items-center justify-center rounded-lg text-blue-600 transition-colors hover:bg-blue-100 hover:text-blue-800"
                                        >
                                            <FaEdit size={14} />
                                        </button>
                                        <button
                                            type="button"
                                            title="Delete address"
                                            aria-label="Delete address"
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                onDeleteAddress(address);
                                            }}
                                            className="flex h-8 w-8 items-center justify-center rounded-lg text-red-500 transition-colors hover:bg-red-100 hover:text-red-700"
                                        >
                                            <FaTrash size={14} />
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-3 space-y-2 border-t border-slate-200/80 pt-3 text-sm text-slate-600">
                                    <p className="flex items-center gap-2.5">
                                        <FaRoad className="w-4 shrink-0 text-slate-400" size={13} />
                                        <span>{address.street}</span>
                                    </p>
                                    <p className="flex items-center gap-2.5">
                                        <FaCity className="w-4 shrink-0 text-slate-400" size={13} />
                                        <span>{address.city}</span>
                                    </p>
                                    <p className="flex items-center gap-2.5">
                                        <FaMap className="w-4 shrink-0 text-slate-400" size={13} />
                                        <span>{address.state}</span>
                                    </p>
                                    <p className="flex items-center gap-2.5">
                                        <FaGlobe className="w-4 shrink-0 text-slate-400" size={13} />
                                        <span>{address.country}</span>
                                    </p>
                                    <p className="flex items-center gap-2.5">
                                        <FaMapMarkerAlt className="w-4 shrink-0 text-slate-400" size={13} />
                                        <span>{address.pinCode}</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                
                    </div>
                );
            }
            )}

            <AddressDelete 
                setOpen={setOpen}
                address={selectedAddress}
                open={open}
            />
        </div>
    );
};

export default AddresssList