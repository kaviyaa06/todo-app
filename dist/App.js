"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
var uuid_1 = require("uuid");
require("./App.css");
function App() {
    var _a = (0, react_1.useState)(""), task = _a[0], setTask = _a[1];
    var _b = (0, react_1.useState)(function () {
        var saved = localStorage.getItem("todos");
        return saved ? JSON.parse(saved) : [];
    }), todos = _b[0], setTodos = _b[1];
    var _c = (0, react_1.useState)("all"), filter = _c[0], setFilter = _c[1];
    var _d = (0, react_1.useState)(false), darkMode = _d[0], setDarkMode = _d[1];
    (0, react_1.useEffect)(function () {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);
    var addTodo = function () {
        if (!task.trim())
            return;
        var newTodo = {
            id: (0, uuid_1.v4)(),
            text: task.trim(),
            completed: false,
        };
        setTodos(function (prev) { return __spreadArray(__spreadArray([], prev, true), [newTodo], false); });
        setTask("");
    };
    var toggleTodo = function (id) {
        setTodos(function (prev) {
            return prev.map(function (todo) {
                return todo.id === id ? __assign(__assign({}, todo), { completed: !todo.completed }) : todo;
            });
        });
    };
    var deleteTodo = function (id) {
        setTodos(function (prev) { return prev.filter(function (todo) { return todo.id !== id; }); });
    };
    var clearCompleted = function () {
        setTodos(function (prev) { return prev.filter(function (todo) { return !todo.completed; }); });
    };
    var filteredTodos = todos.filter(function (todo) {
        if (filter === "active")
            return !todo.completed;
        if (filter === "completed")
            return todo.completed;
        return true;
    });
    return ((0, jsx_runtime_1.jsxs)("div", __assign({ className: "app ".concat(darkMode ? "dark" : "") }, { children: [(0, jsx_runtime_1.jsx)("h1", { children: "\uD83D\uDCDD TypeScript To-Do List" }), (0, jsx_runtime_1.jsx)("button", __assign({ onClick: function () { return setDarkMode(function (prev) { return !prev; }); } }, { children: darkMode ? "☀️ Light Mode" : "🌙 Dark Mode" })), (0, jsx_runtime_1.jsxs)("div", __assign({ style: { marginTop: "20px" } }, { children: [(0, jsx_runtime_1.jsx)("input", { type: "text", value: task, onChange: function (e) { return setTask(e.target.value); }, placeholder: "Enter a task...", onKeyDown: function (e) {
                            if (e.key === "Enter")
                                addTodo();
                        } }), (0, jsx_runtime_1.jsx)("button", __assign({ onClick: addTodo }, { children: "Add" }))] })), (0, jsx_runtime_1.jsxs)("div", __assign({ className: "filters" }, { children: [(0, jsx_runtime_1.jsx)("button", __assign({ className: filter === "all" ? "active" : "", onClick: function () { return setFilter("all"); } }, { children: "All" })), (0, jsx_runtime_1.jsx)("button", __assign({ className: filter === "active" ? "active" : "", onClick: function () { return setFilter("active"); } }, { children: "Active" })), (0, jsx_runtime_1.jsx)("button", __assign({ className: filter === "completed" ? "active" : "", onClick: function () { return setFilter("completed"); } }, { children: "Completed" })), (0, jsx_runtime_1.jsx)("button", __assign({ onClick: clearCompleted }, { children: "Clear Completed" }))] })), (0, jsx_runtime_1.jsx)("ul", { children: filteredTodos.map(function (todo) { return ((0, jsx_runtime_1.jsxs)("li", __assign({ className: todo.completed ? "completed" : "" }, { children: [(0, jsx_runtime_1.jsx)("input", { type: "checkbox", checked: todo.completed, onChange: function () { return toggleTodo(todo.id); } }), (0, jsx_runtime_1.jsx)("span", { children: todo.text }), (0, jsx_runtime_1.jsx)("button", __assign({ onClick: function () { return deleteTodo(todo.id); } }, { children: "Delete" }))] }), todo.id)); }) })] })));
}
exports.default = App;
