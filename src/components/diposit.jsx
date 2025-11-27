import Button from "./button";
import { cardsTheme } from "./globalStyles";
import Input from "./input";
import { AccountData } from "../store/contexts";
import { useContext,useRef } from "react";


function Diposit(){
    let dipositAmount = useRef();
    let ctx = useContext(AccountData);

    return(
        <>
            <div className={`${cardsTheme.lightTheme}`} >
                <div className="">
                    <Input ref={dipositAmount} placeholder={"Add your income"} type="number" />
                    <Button onClick={() => {
                        const dipositValue = dipositAmount.current.value;
                        ctx.onAddIncome(Number(dipositValue));
                        dipositAmount.current.value = "";
                    }}  buttonText={"Add Income"} />
                </div>
            </div>
        </>
    )
}
export default Diposit;