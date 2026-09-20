import React, { useEffect } from 'react'
import DashboardOverview from './DashboardOverview'
import { FaDollarSign, FaShoppingBag, FaShoppingCart, FaUsers } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux';
import { fetchAnalyticsData } from '../../../store/actions';
import ErrorPage from '../../shared/ErrorPage';
import Loader from '../../shared/Loader';

const Dashboard = () => {

  const dispatch = useDispatch();

  const { isLoading, errorMessage } = useSelector((state) => state.errors); 

  const { analyticsData } = useSelector((state) => state.admin);


  useEffect(() => {
    dispatch(fetchAnalyticsData());
  }, [dispatch]);

  if (isLoading) {
    return <Loader text="Loading dashboard data..." />;
  }

  if (errorMessage) {
    return <ErrorPage message={errorMessage} />;
  }
  return (
    <div>
        <div className="flex md:flex-row mt-8 flex-col lg:justify-between
        border border-slate-400 rounded-lg bg-linear-to-r from-blue-50 to-blue-100 shadow-lg">
            <DashboardOverview title="Total Revenue" amount={analyticsData.totalRevenue} Icon={FaDollarSign} revenue={true} />
            <DashboardOverview title="Total Products" amount={analyticsData.totalProducts} Icon={FaShoppingBag} />
            <DashboardOverview title="Total Orders" amount={analyticsData.totalOrders} Icon={FaShoppingCart} />
        </div>
    </div>
  )
}

export default Dashboard