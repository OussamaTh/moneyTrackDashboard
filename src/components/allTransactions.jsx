import { AccountData } from "../store/contexts";
import { useContext } from "react";
import { cardsTheme, table } from "./globalStyles";
import { transactionsTable } from "../data";

function AllTransactions({onCloseAllTransactions}){
    let ctx = useContext(AccountData)

    return(
        <>
            <div className="z-50 fixed left-1/2 top-1/2 bg-[#0000004d] -translate-y-1/2 -translate-x-1/2 backdrop-blur-[5px] w-full h-full">
                <div className={`fixed left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 ${cardsTheme.lightTheme} p-[2rem] w-[80%] max-sm:w-[95%] max-sm:h-[85%] max-h-[70%]`}>
                    <div className="flex justify-between items-center my-2">
                        <h1 className="font-[500] text-[1.5rem]" >All Transactions</h1>
                        <button onClick={() => onCloseAllTransactions()} className="cursor-pointer hover:rotate-90 transition-all duration-200 ">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                            </svg>

                        </button>
                    </div>
                    <table className="w-full ">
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
                            {ctx.transactions.length === 0 ? <tr><td className="border-none text-center py-4" colSpan={4} >No Transaction Available</td></tr> : ctx.transactions.map((transaction,index) => (
                                <tr className="hover:bg-[#f8f8f8]" key={index} >
                                    <td className={`${table.td}`} >{transaction.title}</td>
                                    <td className={`${table.td}`} >${transaction.amount}</td>
                                    <td className={`${table.td}`} >{transaction.categorie}</td>
                                    <td className={`${table.td}`} >{transaction.date}</td>
                                </tr>  
                            ))}
                        </tbody>
                                    
                    </table>
            </div>
            </div>
        </>
    )
}
export default AllTransactions;