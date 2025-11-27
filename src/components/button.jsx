import { buttonStyle } from "./globalStyles";

function Button({buttonText,...props}){
    return(
        <>
            <button {...props} className={` ${buttonStyle.defultButton}`} >{buttonText}</button>
        </>
    )
}
export default Button;