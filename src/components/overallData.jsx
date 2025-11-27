import InfoBox from "./infoBox";
import { AccountData } from "../store/contexts";
import { useContext } from "react";

function OverallData(){

    let accountData = useContext(AccountData)
    return(
        <>
            <div className="grid  mt-1 max-lg:gap-1 gap-3 grid-cols-[repeat(3,1fr)] max-lg:grid-cols-[repeat(1,1fr)]">
                <InfoBox 
                    label={"Total Balance"}
                    amount={accountData.userData.balance.toFixed(2)}
                    addStyling={""}
                />
                <InfoBox 
                    label={"Total Income"}
                    amount={accountData.userData.income.toFixed(2)}
                    addStyling={"text-[#147728]"}
                />
                <InfoBox 
                    label={"Total Expenses"}
                    amount={accountData.userData.expenses.toFixed(2)}
                    addStyling={"text-[#de2e16]"}
                />
            </div>  
        </>
    )
}
export default OverallData;