import { useState } from "react"
import Dashboard from "./components/dashboard"
import InfoBox from "./components/infoBox"
import SideBar from "./components/sideBar"
import Transactions from "./components/transactions"
import TransactionType from "./components/transactionType"
import { AccountData, AccountDataCtx } from "./store/contexts"
import OverallData from "./components/overallData"
import Donut from "./components/donut"

function App() {
  const [switchTab , setSwitch] = useState("addTransaction");
  
  
  function handleSwitch(currentTab){
      setSwitch(currentTab)
  }
  return (
    <>
      <AccountDataCtx  >
      <section className="h-auto min-h-screen " >
    {/*     <SideBar /> */}
        <Dashboard>
          <h1 className="
                    font-[500]
                    text-[2rem]
                    max-sm:text-center
          " >My Finance Dashboard</h1>
          <div className=" h-full p-2 pt-1 pb-4 ">
                <OverallData />
              <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-3">
                  <TransactionType onSwitch={handleSwitch} switchedTab={switchTab} />
                  <Transactions />
              </div>
          <div className="">
            <Donut />
          </div>
          </div>
        </Dashboard>

      </section>
    </AccountDataCtx>
    </>
  )
}

export default App
