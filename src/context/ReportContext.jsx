import { createContext, useContext, useReducer, useEffect } from "react";

const ReportContext = createContext();

const initialState = {
  items: JSON.parse(localStorage.getItem("traceit_items") || "[]"),
};

function reportReducer(state, action) {
  switch (action.type) {
    case "SET_INITIAL_ITEMS":
      if (state.items.length > 0) return state;
      return { ...state, items: action.payload };

    case "ADD_REPORT":
      return { ...state, items: [action.payload, ...state.items] };

    case "ADD_CLAIM":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.itemId
            ? { ...item, claims: [...(item.claims || []), action.payload.claim] }
            : item
        ),
      };

    case "UPDATE_CLAIM_STATUS":
      return {
        ...state,
        items: state.items.map((item) => {
          if (item.id !== action.payload.itemId) return item;
          const updatedClaims = item.claims.map((c) =>
            c.id === action.payload.claimId
              ? { ...c, status: action.payload.status }
              : c
          );
          const isAccepted = action.payload.status === "Accepted";
          return {
            ...item,
            status: isAccepted ? "Reunited" : item.status,
            claims: updatedClaims,
          };
        }),
      };

    default:
      return state;
  }
}

export function ReportProvider({ children }) {
  const [state, dispatch] = useReducer(reportReducer, initialState);

  useEffect(() => {
    localStorage.setItem("traceit_items", JSON.stringify(state.items));
  }, [state.items]);

  return (
    <ReportContext.Provider value={{ items: state.items, dispatch }}>
      {children}
    </ReportContext.Provider>
  );
}

export const useReports = () => useContext(ReportContext);