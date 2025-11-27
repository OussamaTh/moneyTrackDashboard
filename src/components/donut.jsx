import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { AccountData } from "../store/contexts";
import { useContext } from "react";
import { cardsTheme, shadow } from "./globalStyles";
const COLORS = ["#3b82f6", "#ef4444", "#22c55e", "#eab308","#f97316"];


function Donut(){
    let ctx = useContext(AccountData)
    let transactions = ctx.transactions
    let providedChartData = ctx.chartData;

    
    return(
        <>
        {providedChartData.length === 0 ? undefined : <div style={shadow.lightShadow} className={`${cardsTheme.lightTheme} grid justify-center`} >
            <PieChart  width={400} height={300}>
            <Pie
            data={providedChartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            dataKey="value"
            label
            >
            {providedChartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
            </Pie>
            <Tooltip />
            <Legend />
        </PieChart>
        </div> }
        </>
    )
}

export default Donut;