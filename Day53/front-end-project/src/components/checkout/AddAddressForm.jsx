import { useForm } from 'react-hook-form';
import InputField from '../shared/InputField';
import Spinner from '../shared/Spinner';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { useEffect, useState } from 'react';
import { addUpdateUserAddress } from '../../store/actions';

const AddAddressForm = ({ address, setOpenAddressModal }) => {

    const { isLoading } = useSelector((state) => state.errors);

    const dispatch = useDispatch();
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm({ mode: 'onChange' });
    
    const onSubmit = async (data) => {
       if (address?.addressId) {
            dispatch(addUpdateUserAddress(data, toast, address.addressId, setOpenAddressModal));
        } else {
            dispatch(addUpdateUserAddress(data, toast, null, setOpenAddressModal));
        }
       
    };

    useEffect(() => {
        if (address?.addressId) {
            setValue("buildingName", address?.buildingName);
            setValue("street", address?.street);
            setValue("city", address?.city);
            setValue("state", address?.state);
            setValue("country", address?.country);
            setValue("pinCode", address?.pinCode);
        }
    }, [address]);

  return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-800">
                {address?.addressId ? "Edit Address" : "Add New Address"}
            </h2>

            <div className="grid grid-cols-2 gap-4 ">
                <InputField
                    label="Building name"
                    id="buildingName"
                    type="text"
                    placeholder="Apartment or building name"
                    register={register}
                    errors={errors}
                    required
                    min={5}
                    message="Building name must be at least 5 characters"
                />
                <InputField
                    label="Street"
                    id="street"
                    type="text"
                    placeholder="Street address"
                    register={register}
                    errors={errors}
                    required
                    min={5}
                    message="Street must be at least 5 characters"
                />
                <InputField
                    label="City"
                    id="city"
                    type="text"
                    placeholder="City"
                    register={register}
                    errors={errors}
                    required
                    min={2}
                    message="City must be at least 2 characters"
                />
                <InputField
                    label="State"
                    id="state"
                    type="text"
                    placeholder="State"
                    register={register}
                    errors={errors}
                    required
                    min={2}
                    message="State must be at least 2 characters"
                />
                <InputField
                    label="Country"
                    id="country"
                    type="text"
                    placeholder="Country"
                    register={register}
                    errors={errors}
                    required
                    min={2}
                    message="Country must be at least 2 characters"
                />
                <InputField
                    label="Pin code"
                    id="pinCode"
                    type="text"
                    placeholder="Pin code"
                    register={register}
                    errors={errors}
                    required
                    min={5}
                    message="Pin code must be at least 5 characters"
                />
            </div>

            <button
                disabled={isLoading}
                type="submit"
                className="w-full rounded-md bg-blue-500 py-2 font-semibold text-white transition-colors hover:bg-blue-700"
            >
                {isLoading ? (
                    <div className="flex items-center justify-center">
                        <Spinner /> Loading...
                    </div>
                ) : (
                    "Save address"
                )}
            </button>
        </form>
  )
}

export default AddAddressForm