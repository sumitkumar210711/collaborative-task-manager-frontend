import type { JSX } from "react";

import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";


const ProtectedUserLayouts = () : JSX.Element =>{

    return(
        <>
        <Navbar />

        <main className="px-10 py-6">
            <Outlet />
        </main>
        
        </>
    )
}

export default ProtectedUserLayouts;