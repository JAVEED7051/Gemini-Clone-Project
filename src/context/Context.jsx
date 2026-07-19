import { createContext } from "react";

const Context = createContext();
const ContextProvider =(props)=>{
    const contextValue ={
        const onSent = async (prompt)=>{
            
        }

    }
    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}
export default ContextProvider