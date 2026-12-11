
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout() {
    return (
        <>
            <Navbar />

            <main>
                <Outlet />
            </main>

            <footer>
                &copy; 2026 THE BIG G
            </footer>
        </>
    );
}

export default Layout;
