function Dashboard({children}){
    return(
        <>
            <div className="
            w-[100%]
            h-auto
            bg-[#f8f4fc]
            p-[2rem]
            max-sm:p-[0.5rem]
            py-[1rem]
            ">
               {children} 
            </div>
        </>
    )
}
export default Dashboard;