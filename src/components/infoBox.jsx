import { cardsTheme, shadow } from "./globalStyles";

function InfoBox({label,amount,addStyling}){

    return(
        <>
            <div className={`${cardsTheme.lightTheme}`}
                 style={shadow.lightShadow}
            >
                <p className="font-[500]" >{label}</p>
                <h1 className={`font-[500] text-[2rem] ${addStyling}`} >${amount}</h1>
            </div>
        </>     
    )
}
export default InfoBox;