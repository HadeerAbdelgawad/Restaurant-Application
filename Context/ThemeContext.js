import { createContext, useState } from "react"

export var theme = createContext()

    export function ThemeProvider({children}){
        const [isDark , setIsDark]= useState(false)
    return(
        <theme.Provider value={{isDark,setIsDark}}>
            {children}
        </theme.Provider>
    )
}