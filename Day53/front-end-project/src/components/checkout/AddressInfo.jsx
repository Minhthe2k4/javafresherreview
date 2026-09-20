import { Skeleton } from "@mui/material";
import Spinner from "../shared/Spinner";
import { FaAddressBook } from "react-icons/fa";
import AddressInfoModal from "./AddressInfoModal";
import AddAddressForm from "./AddAddressForm";
import { useState } from "react";
import { useSelector } from "react-redux";
import AddresssList from "./AddressList";

const AddressInfo = () => {

    const addresses = useSelector((state) => state.auth.address);
    const isLoading = useSelector((state) => state.errors.isLoading);
    const noAddressExist = !isLoading && addresses.length === 0;

    const [openAddAddressForm, setOpenAddAddressForm] = useState(false);

    const [selectedAddress, setSelectedAddress] = useState("");

    const addNewAddressHandler = () => {
        setSelectedAddress("");
        setOpenAddAddressForm(true);
    };

  return (
    <div className="pt-4">
      {
        noAddressExist ? (
            <div className="flex flex-col items-center justify-center space-y-4">
                <FaAddressBook className="text-6xl text-gray-400" />
                <h1 className="text-2xl font-bold text-slate-800 text-center font-montserrat lg:text-3xl">No Address Found</h1>
                <p className="text-gray-600 text-center">Please add your  address to proceed with the checkout.</p>
                <button 
                onClick={addNewAddressHandler}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Add Address
                </button>
            </div>
        ) : (
            <div className="relative p-6 rounded-lg max-w-md mx-auto">
                <h1 className="text-2xl font-bold mb-4 flex self-center justify-center">
                    Select Address
                </h1>
                {
                    isLoading ? (
                        <div className="py-4 px-8 flex flex-col items-center justify-center gap-4">
                            <Skeleton variant="rectangular" width={210} height={60} />
                            <Skeleton variant="rectangular" width={210} height={60} />
                            <Skeleton variant="rectangular" width={210} height={60} />
                            <Skeleton variant="rectangular" width={210} height={60} />
                        </div>
                    ) : (
                        <>
                            <div className="space-y-4 pt-6">
                                <AddresssList 
                                    addresses={addresses}
                                    selectedAddress={selectedAddress}
                                    setSelectedAddress={setSelectedAddress}
                                    openAddressModal={setOpenAddAddressForm}
                                />
                            </div>

                            { addresses.length > 0 && (
                                <div className="flex justify-center mt-6">
                                    <button 
                                        onClick={addNewAddressHandler}
                                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                                    >
                                        Add Address
                                    </button>
                                </div>
                            )}
                        </>
                    )
                }
            </div>
        )
      }

    {/* Here, children (<AddAddressForm />) will be rendered inside the modal */}
    <AddressInfoModal open={openAddAddressForm} setOpen={setOpenAddAddressForm}>
        <AddAddressForm address={selectedAddress} setOpenAddressModal={setOpenAddAddressForm} />
    </AddressInfoModal>
    </div>
  );
};

export default AddressInfo;