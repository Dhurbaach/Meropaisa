import DashboardLayout from "../../components/layouts/DashboardLayout"
import { useUserAuth } from "../../../hooks/useUserAuth";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPaths";
import InfoCard from "../../components/cards/InfoCard";
import { LuHandCoins,LuWalletMinimal } from "react-icons/lu";
import {IoMdCard} from 'react-icons/io';
import RecentTransactions from "../../components/Dashboard/RecentTransactions";
import FinanceOverview from "../../components/Dashboard/FinanceOverview";
import ExpenseTransactions from "../../components/Dashboard/ExpenseTransactions";
import last30DaysExpenses from "../../components/Dashboard/Last30daysExpenses";


export default function Home() {
    useUserAuth();
    const navigate = useNavigate();
    const [dashboardData, setdashboardData] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchDashboardData = async () => {
        if (loading) return;
        setLoading(true);
        try {
            const response = await axiosInstance.get(`${API_PATHS.DASHBOARD.GET_DATA}`);
            console.log("Dashboard API Response:", response.data);
            setdashboardData(response.data);
        } catch (error) {
            console.log("Somehing went wrong. Please try again.", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(()=>{
        fetchDashboardData();
        return()=>{};
    },[]);

    const addThousandsSeparator=(num)=>{
        if (num==null || isNaN(num)) return "";
        const [integerPart, decimalPart] = num.toString().split(".");
        const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;
    }

    return (
        <DashboardLayout activeMenu="Dashboard">
            <div className="my-5 mx-auto">
              <div className="grid gird-cols-1 md:grid-cols-3 gap-6">
                <InfoCard
                    icon={<IoMdCard/>}
                    label="Total Balance"
                    value={addThousandsSeparator(dashboardData?.totalBalance || 0)}
                    color="bg-primary"/>

                     <InfoCard
                    icon={<LuWalletMinimal/>}
                    label="Total Income"
                    value={addThousandsSeparator(dashboardData?.totalIncome || 0)}
                    color="bg-orange-500"/>

                     <InfoCard
                    icon={<LuHandCoins/>}
                    label="Total Expense"
                    value={addThousandsSeparator(dashboardData?.totalExpense || 0)}
                    color="bg-red-500"/>

                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <RecentTransactions
                    transactions={dashboardData?.recentTransactions || []}
                    onSeeMore={()=>navigate("/expense")}/>
                    <FinanceOverview
                    totalBalance={dashboardData?.totalBalance || 0}
                    totalIncome={dashboardData?.totalIncome || 0}
                    totalExpense={dashboardData?.totalExpense || 0}
                    />

                    <ExpenseTransactions
                    transactions={dashboardData?.last30DaysExpenseTransactions?.transactions || []}
                    onSeeMore={()=>navigate("/expense")}/>

                    <last30DaysExpenses
                    data={dashboardData?.last30DaysExpenseTransactions?.transactions || []}
                    />  
                </div>
            </div>
        </DashboardLayout>
    )
}