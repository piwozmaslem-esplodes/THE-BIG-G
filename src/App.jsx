import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/appLayout/Layout";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Statistics from "./pages/Statistics";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="courses" element={<Courses />} />
                    <Route path="statistics" element={<Statistics />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;