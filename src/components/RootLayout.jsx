import { Outlet } from "react-router-dom"
import MainNavigation from "./MainNavigation"
import "./RootLayout.css"

export default function RootLayout(){
    return(
        <div className="layout">
            
            <MainNavigation/>
            <main>
                <Outlet/>
            </main>
        </div>
    )
}