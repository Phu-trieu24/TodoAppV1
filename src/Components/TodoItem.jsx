//TodoItem.jsx

import React from "react";
import PropTypes from "prop-types";

const TodoItem = (props) => {
    const todo = props.todoProps;
    const completedCheck = props.checkboxHandleFunc;
    const deleteBtnFunc = props.deleteBtnHandleFunc;

    // Style
    const todoItemStyle = {
        background: "#f4f4f4",
        padding: "10px",
        borderBottom: "1px #ccc dotted",
        textDecoration: todo.completed ? "line-through" : "none",
    };

    const deleteButtonStyle = {
        background: "#050404ff",
        color: "#fff",
        border: "none",
        padding: "5px 9px",
        borderRadius: "50%",
        cursor: "pointer",
        float: "right",
    };

    return (
        <div style={todoItemStyle}>
            <input
                type="checkbox"
                onChange={completedCheck}
                checked={todo.completed}
            />
            {todo.title}
            <button style={deleteButtonStyle} onClick={deleteBtnFunc}>
                Delete
            </button>
        </div>
    );
};

// PropsTypes
TodoItem.propTypes = {
    todoProps: PropTypes.object.isRequired,
    checkboxHandleFunc: PropTypes.func.isRequired,
    deleteBtnHandleFunc: PropTypes.func.isRequired,
};
export default TodoItem;
