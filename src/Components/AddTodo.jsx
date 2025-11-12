import React, { useState } from "react";
// AddTodo.jsx
const AddTodo = (props) => {
    const addTodoFunc = props.addTodoFunc;
    const [title, setTitle] = useState("");

    // Style
    const addTodoFormStyle = {
        display: "flex",
    };

    const addTodoInputStyle = {
        flex: "10",
        padding: "5px",
    };

    const addTodoSubmitStyle = {
        flex: "1",
    };

    // Function

    const changeTitle = (event) => {
        setTitle(event.target.value);
    };

    const addSingleTodo = (event) => {
        event.preventDefault();
        if (title.trim !== "") {
            addTodoFunc(title);
            setTitle("");
        }
    };

    return (
        <div>
            <form style={addTodoFormStyle} onSubmit={addSingleTodo}>
                <input
                    type="text"
                    name="title"
                    placeholder="Input your task here!"
                    style={addTodoInputStyle}
                    value={title}
                    onChange={changeTitle}
                />
                <input type="submit" value="ADD" style={addTodoSubmitStyle} />
            </form>
        </div>
    );
};

// PropsTypes

export default AddTodo;
