import {useEffect, useState} from 'react';
import CustomBarChart from '../Charts/CustomBarChart';

const Last30daysExpenses = ({data}) => {

    const [chartData,setChartData] =useState([]);
    useEffect(()=>{
        const result=prepareExpenseBarChartData(data);
        setChartData(result);
        return()=>{};
    },[data]);

    const prepareExpenseBarChartData=(data=[])=>{
        const chartData=data.map((item)=>{
            return {
                category:item?.category,
                amount:item?.amount
            }
        });
        return chartData;
    }

  return (
    <div className='card col-span-1'>
        <div className='flex items-center justify-between'>
            <h5 className='text-lg'>Last 30 days Expenses</h5>
        </div>
        <CustomBarChart data={chartData}/>
    </div>
  )
}

export default Last30daysExpenses