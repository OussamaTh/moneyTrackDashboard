import { cardsTheme } from "./globalStyles"

function PopUp({popupTitle,popupDesc,popupButton,popupStyle,button,onClick,...props}){
    return(
        <>
            <div {...props} className={`popUp fixed  min-w-[300px] opacity-0 left-1/2 -translate-y-1/2 -translate-x-1/2 p-[1.5rem] rounded-lg my-2 ${popupStyle}`}>
                <h1 className="font-[500] text-[1.5rem] my-1" >{popupTitle}</h1>
                <p>{popupDesc}</p>
                {button ? <button onClick={onClick} className="bg-black float-right text-white p-1 px-3 rounded-sm mt-3 cursor-pointer" >{popupButton}</button> : undefined }
            </div>
        </>
    )
}
export default PopUp