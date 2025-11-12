//Todo.jsx

import React, { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import AddTodo from "./AddTodo";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";

const Todo = () => {
    const [todoList, settodoList] = useState([
        // { id: uuidv4(), title: "task1", completed: false },
        // { id: uuidv4(), title: "task2", completed: false },
        // { id: uuidv4(), title: "task3", completed: true },
    ]);

    useEffect(() => {
        const getTodos = async () => {
            try {
                const res = await axios.get(
                    "https://jsonplaceholder.typicode.com/todos"
                );
                // console.log(res.data);
                settodoList(res.data);
            } catch (error) {
                console.log(error.message);
            }
        };
        getTodos();
    }, []);

    const checkboxHandle = (id) => {
        const newTodoList = todoList.map((todo) => {
            if (todo.id === id) {
                return { ...todo, completed: !todo.completed }; // ?? tai sao
            }
            return todo;
        });
        settodoList(newTodoList);
    };

    const deleteBtnHandle = async (id) => {
        try {
            await axios.delete(
                `https://jsonplaceholder.typicode.com/todos/${id}`
            );
            const newTodoList = todoList.filter((todo) => todo.id !== id);
            console.log(newTodoList);
            settodoList(newTodoList);
        } catch (error) {
            console.log(error.message);
        }
    };

    const addTodo = async (title) => {
        // Create new ID
        // const maxID = Math.max(...todoList.map((todo) => todo.id));
        // let newID = todoList.length === 0 ? 1 : maxID + 1;
        // console.log(newID);

        //
        try {
            const res = await axios.post(
                "https://jsonplaceholder.typicode.com/todos",
                {
                    title: title,
                    completed: false,
                }
            );
            console.log(res.data);
            const newTodo = [res.data, ...todoList];
            settodoList(newTodo);
        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <div>
            <AddTodo addTodoFunc={addTodo} />
            {todoList.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todoProps={todo}
                    checkboxHandleFunc={() => checkboxHandle(todo.id)}
                    deleteBtnHandleFunc={() => deleteBtnHandle(todo.id)}
                />
            ))}
        </div>
    );
};

export default Todo;
