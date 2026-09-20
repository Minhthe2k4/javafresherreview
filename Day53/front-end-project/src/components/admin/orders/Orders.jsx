import React from 'react'
import OrderTable from './OrderTable'
import { FaShoppingCart } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import useOrderFilter from '../../../hooks/useOrderFilter';

const Orders = () => {

  // const emptyOrders = false; // Replace with your logic to determine if there are no orders

  const { adminOrders, pagination } = useSelector((state) => state.orders);

  const hasNoOrders =
    adminOrders !== null &&
    adminOrders.length === 0 &&
    pagination?.totalElement === 0;

  useOrderFilter();


  return (
    <div className="w-full min-w-0 pb-6 pt-20">
        {
            hasNoOrders ? (
                <div className="flex flex-col items-center justify-center text-gray-600 h-full">
                    <FaShoppingCart size={50} className="mb-4" />
                    <h2 className="text-2xl font-semibold mb-2">No Orders Placed Yet</h2>
                </div>
            ) : (
                <OrderTable adminOrders={adminOrders} pagination={pagination} />
            )
        }
    </div>
  )
}

export default Orders