import { createContext, useReducer, useEffect } from "react";

export const AccountData = createContext({
  userData: { balance: 0, income: 0, expenses: 0 },
  transactions: [],
  onAddIncome: () => {},
  onAddTransaction: () => {},
  chartData: []
});

function transactionReducer(state, action) {
  if (action.type === "addTransaction") {
    return {
      ...state,
      transactions: [...state.transactions, action.tData],
      userData: {
        balance: state.userData.balance - action.tData.amount,
        income: state.userData.income,
        expenses: state.userData.expenses + action.tData.amount
      }
    };
  }
  if (action.type === "deposit") {
    return {
      ...state,
      userData: {
        balance: state.userData.balance + action.depositAmount,
        income: state.userData.income + action.depositAmount,
        expenses: state.userData.expenses
      }
    };
  }

  return state;
}

export function AccountDataCtx({ children }) {
  const storedData = JSON.parse(localStorage.getItem("accountData")) || {
    transactions: [],
    userData: {
      balance: 0,
      income: 0,
      expenses: 0
    }
  };

  const [transactionState, transactionDispatch] = useReducer(
    transactionReducer,
    storedData
  );
  
  
  useEffect(() => {
    localStorage.setItem("accountData", JSON.stringify(transactionState));
  }, [transactionState]);

  function handleAddIncome(depositValue) {
    transactionDispatch({
      type: "deposit",
      depositAmount: depositValue
    });
  }

  function handleAddTransaction(transactionData) {
    transactionDispatch({
      type: "addTransaction",
      tData: transactionData
    });
  }

  const categoryCounts = transactionState.transactions.reduce((acc, t) => {
    const category = t.categorie || "Uncategorized"; 
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(categoryCounts).map(([name, value]) => ({
    name,
    value
  }));

  let genDataCtxValue = {
    userData: transactionState.userData,
    transactions: transactionState.transactions,
    onAddIncome: handleAddIncome,
    onAddTransaction: handleAddTransaction,
    chartData: chartData
  };

  return (
    <AccountData.Provider value={genDataCtxValue}>
      {children}
    </AccountData.Provider>
  );
}
