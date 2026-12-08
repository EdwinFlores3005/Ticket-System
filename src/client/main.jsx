import React from "react";
import { createRoot } from "react-dom/client";
import PageWrapper from './components/layouts/PageWrapper';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<PageWrapper/>} />
                <Route path="/tickets" element={<PageWrapper />} />
                <Route path="/closed-tickets" element={<PageWrapper />} />
                <Route path="/open-tickets" element={<PageWrapper />} />
            </Routes>
        </Router>

    );
}

const root = createRoot(document.getElementById("App"));
root.render(<App/>);
