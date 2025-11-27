import Button from "./button";
import { cardsTheme, popup, shadow } from "./globalStyles";
import Input from "./input";
import { useRef,useContext, useState } from "react";
import { AccountData } from "../store/contexts";
import PopUp from "./popUp";

function AddTransaction(){
    const [alertPopup,setAlertPopup] = useState(false);
    const [successPopup,setSuccessPopup] = useState(false);
    let title = useRef();
    let amount = useRef();
    let categorie = useRef();
    let date = useRef();
    let ctx = useContext(AccountData)

    function handleClosePopUp(){
        setAlertPopup(false)
    }

    return(
        <>
            <div className={`${cardsTheme.lightTheme}`} >
                <p className="font-[500]">Add Transactions</p>
                <div className="">
                    <Input ref={title} placeholder={"Title"} type="text" />
                    <div className="flex gap-3">
                        <Input ref={amount} placeholder={"Amount"} type="number" /> 
                        <Input ref={categorie} placeholder={"Categorie"} type="text"/>
                    </div>
                    <Input ref={date} placeholder={"Date"} type="date" />
                    <Button onClick={() => {
                        const titleValue = title.current.value.trim();
                        const amountValue = amount.current.value.trim();
                        const categorieValue = categorie.current.value.trim();
                        const dateValue = date.current.value.trim();

                        if (titleValue === "" || amountValue === "" || categorieValue === "" || dateValue === "") {
                            setAlertPopup(true)
                            setTimeout(() => {
                                setAlertPopup(false)
                            },5000)
                            return; 
                        }
                        
                        else if (titleValue && amountValue && categorieValue && dateValue) {
                            setSuccessPopup(true)
                            setTimeout(() => {
                            setSuccessPopup(false)
                            }, 5000)
                        }

                        let transactionData = {
                            title: title.current.value,
                            amount: Number(amount.current.value),
                            categorie: categorie.current.value,
                            date: date.current.value,
                        } 
                        ctx.onAddTransaction(transactionData);
                        title.current.value = "";
                        amount.current.value = "";
                        categorie.current.value = "";
                        date.current.value = "";
                        

                    }}  buttonText={"Add Transaction"} />
                </div>
            </div>
                        {alertPopup && (
                            <PopUp
                            popupTitle="Invalid Input"
                            popupDesc="Please fill In All fields"
                            popupButton="Got it"
                            button={true}
                            popupStyle={popup.errorPopup}
                            onClick={handleClosePopUp}
                            />
                        )}

                        {successPopup && (
                            <PopUp style={{textAlign: "center"}}
                            popupTitle="Success!"
                            popupDesc="Transaction added successfully"
                            popupStyle={popup.successPopup}
                            />
                        )}
        </>
    )
}
export default AddTransaction;