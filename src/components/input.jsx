function Input({placeholder,...props}){
    return(
        <>
            <input placeholder={placeholder} className="border-1 p-1 px-2 text-[0.9rem] rounded-md my-1 w-full border-[#b6b6b6]" {...props} />
        </>
    )
}
export default Input;