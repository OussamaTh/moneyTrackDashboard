import { transactionsTable } from "../data";
import { cardsTheme, shadow, table } from "./globalStyles";
import { AccountData } from "../store/contexts";
import { useContext, useState } from "react";
import AllTransactions from "./allTransactions";


function Transactions(){
    const [allTransactions,setAllTransactions] = useState(false);
    let ctx = useContext(AccountData)

    function handleCloseAllTransactions(){
        setAllTransactions(false)
    }


    return(
        <>
            <div className={`${cardsTheme.lightTheme} min-h-[320px]`} style={shadow.lightShadow}>
                <div className="flex justify-between pb-[1rem]">
                    <p className="font-[500]">Recent Transactions</p>
                    <button onClick={() => setAllTransactions(true)} className="text-[#0471ff] cursor-pointer text-[0.9rem] hover:opacity-80" >View All</button>
                </div>
                <table className="w-full">
                    <thead>
                        <tr className="bg-[#eeeeee]" >
                        {transactionsTable.map((col,index) => {
                            return(
                                <th key={index} className={`${table.th}`}>{col.th}</th>
                                )
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {ctx.transactions.length === 0 ? <tr><td className="border-none text-center py-4" colSpan={4} >No Transaction Available</td></tr> :  ctx.transactions.slice(-4).reverse().map((transaction,index) => (
                            <tr className="hover:bg-[#f8f8f8]" key={index} >
                                <td className={`${table.td}`} >{transaction.title}</td>
                                <td className={`${table.td}`} >${transaction.amount}</td>
                                <td className={`${table.td}`} >{transaction.categorie}</td>
                                <td className={`${table.td}`} >{transaction.date}</td>
                            </tr>  
                        ))}
                    </tbody>
                    
                </table>
                {allTransactions && <AllTransactions onCloseAllTransactions={handleCloseAllTransactions}  />}
            </div>
        </>
    )
}
export default Transactions;