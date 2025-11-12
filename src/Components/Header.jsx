import React from "react";

const Header = () => {
    const headerStyle = {
        background: "#333",
        color: "#fff",
        textAlign: "center",
        padding: "10px",
    };

    return (
        <div style={headerStyle}>
            <h1>🥳 Welcome to my TodoApp V1 🥳</h1>
            <h2>"Start with the smallest steps"</h2>
        </div>
    );
};

export default Header;
