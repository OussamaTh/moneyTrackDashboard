import AddTransaction from "./addTransaction";
import Diposit from "./diposit";
import { cardsTheme, shadow } from "./globalStyles";

function TransactionType({onSwitch,switchedTab}){

    let tab;
    if (switchedTab === "addTransaction"){
        tab = <AddTransaction />
    }
    else if (switchedTab === "diposit"){
        tab = <Diposit />
    }

    return(
        <>
            <div className={`${cardsTheme.lightTheme}`} style={shadow.lightShadow}>
                <menu>
                    <button onClick={() => onSwitch("addTransaction")} className={`mx-2 cursor-pointer font-[500] ${switchedTab === "addTransaction" ? "border-b-3" : ""}  pb-1`} >Add Transaction</button>
                    <button onClick={() => onSwitch("diposit")} className={`mx-2 cursor-pointer font-[500] ${switchedTab === "diposit" ? "border-b-3" : ""} `} >Diposit</button>
                </menu>
                {tab}
            </div>
        </>
    )
}
export default TransactionType;