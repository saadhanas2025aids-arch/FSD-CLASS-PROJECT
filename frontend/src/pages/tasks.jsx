{/*
import { useState } from "react";
import API from "../components/api";

function Tasks(){
    const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");
    const [dueDate,setDueDate] = useState("");
    const [tasks,setTasks] = useState([]);
    const [showTasks,setShowTasks] = useState(false);
    const [editId,setEditId] = useState("");

    async function createTask(){
        const response = await API.post("/api/tasks/createtask", {
            title,
            description,
            dueDate
        });

        console.log(response.data);

        setTitle("");
        setDescription("");
        setDueDate("");

        if(showTasks){
            getTasks();
        }
    }

    async function getTasks(){
        const response = await API.get("/api/tasks/gettasks");
        setTasks(response.data.data);
        setShowTasks(true);
    }

    function editTask(task){
        setEditId(task._id);
        setTitle(task.title);
        setDescription(task.description);
        setDueDate(task.dueDate.split("T")[0]);
    }

    async function updateTask(){
        const response = await API.put(
            `/api/tasks/updatetask/${editId}`,
            {
                title,
                description,
                dueDate
            }
        );

        console.log(response.data);

        setTitle("");
        setDescription("");
        setDueDate("");
        setEditId("");

        getTasks();
    }

    async function deleteTask(id){
        const confirmDelete = window.confirm("Are you sure you want to delete this task?");

        if(confirmDelete){
            const response = await API.delete(`/api/tasks/deletetask/${id}`);

            console.log(response.data);

            getTasks();
        }
    }

    return (
        <div className="p-6">

            <h2 className="text-2xl font-bold mb-5">Tasks</h2>

            <div className="bg-white shadow rounded-lg p-5 mb-6">

                <input
                    className="border rounded p-2 w-full mb-3"
                    type="text"
                    placeholder="Enter the task title"
                    value={title}
                    onChange={(e)=>setTitle(e.target.value)}
                />

                <textarea
                    className="border rounded p-2 w-full mb-3"
                    placeholder="Enter the task description"
                    value={description}
                    onChange={(e)=>setDescription(e.target.value)}
                />

                <input
                    className="border rounded p-2 w-full mb-3"
                    type="date"
                    value={dueDate}
                    onChange={(e)=>setDueDate(e.target.value)}
                />

                {editId ? (
                    <button
                        className="bg-orange-500 text-white px-5 py-2 rounded hover:bg-orange-600"
                        onClick={updateTask}
                    >
                        Update Task
                    </button>
                ) : (
                    <button
                        className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
                        onClick={createTask}
                    >
                        Add Task
                    </button>
                )}

            </div>

            <button
                className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700 mb-4"
                onClick={getTasks}
            >
                Task List
            </button>

            {showTasks && (
                <div className="overflow-x-auto bg-white shadow rounded-lg">

                    <table className="w-full text-left border-collapse">

                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 border">Title</th>
                                <th className="p-3 border">Description</th>
                                <th className="p-3 border">Due Date</th>
                                <th className="p-3 border">Status</th>
                                <th className="p-3 border">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {tasks.length > 0 ? (
                                tasks.map((task)=>{
                                    return (
                                        <tr key={task._id} className="hover:bg-gray-50">
                                            <td className="p-3 border">{task.title}</td>
                                            <td className="p-3 border">{task.description}</td>
                                            <td className="p-3 border">
                                                {new Date(task.dueDate).toLocaleDateString()}
                                            </td>
                                            <td className="p-3 border">{task.status}</td>

                                            <td className="p-3 border">
                                                <button
                                                    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                                                    onClick={()=>editTask(task)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="bg-red-600 text-white px-3 py-1 rounded"
                                                    onClick={()=>deleteTask(task._id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    )
                                })
                            ) : (
                                <tr>
                                    <td colSpan="5" className="p-4 text-center text-gray-500">
                                        No tasks found
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                </div>
            )}

        </div>
    )
};

export default Tasks;*/}


import { useState } from "react";
import API from "../components/api";

function Tasks(){
    const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");
    const [dueDate,setDueDate] = useState("");
    const [tasks,setTasks] = useState([]);
    const [showTasks,setShowTasks] = useState(false);
    const [editId,setEditId] = useState("");
    const [search,setSearch] = useState("");
    const [filterStatus,setFilterStatus] = useState("All");

    async function createTask(){
        const response = await API.post("/api/tasks/createtask", {
            title,
            description,
            dueDate
        });

        console.log(response.data);

        setTitle("");
        setDescription("");
        setDueDate("");

        if(showTasks){
            getTasks();
        }
    }

    async function getTasks(){
        const response = await API.get("/api/tasks/gettasks");
        setTasks(response.data.data);
        setShowTasks(true);
    }

    function editTask(task){
        setEditId(task._id);
        setTitle(task.title);
        setDescription(task.description);
        setDueDate(task.dueDate.split("T")[0]);
    }

    async function updateTask(){
        const response = await API.put(
            `/api/tasks/updatetask/${editId}`,
            {
                title,
                description,
                dueDate
            }
        );

        console.log(response.data);

        setTitle("");
        setDescription("");
        setDueDate("");
        setEditId("");

        getTasks();
    }

    async function deleteTask(id){
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if(confirmDelete){
            const response = await API.delete(
                `/api/tasks/deletetask/${id}`
            );

            console.log(response.data);
            getTasks();
        }
    }
    async function completeTask(task){
    const response = await API.put(`/api/tasks/updatetask/${task._id}`, {
        title: task.title,
        description: task.description,
        dueDate: task.dueDate,
        status: "Completed"
    });

    console.log(response.data);
    getTasks();
}

    function cancelEdit(){
        setEditId("");
        setTitle("");
        setDescription("");
        setDueDate("");
    }

    const filteredTasks = tasks.filter((task)=>{
        const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());

        const matchesStatus = filterStatus === "All" ||
            task.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    const pendingTasks = tasks.filter(
        (task)=>task.status === "Pending"
    ).length;

    const completedTasks = tasks.filter(
        (task)=>task.status === "Completed"
    ).length;

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 p-4 md:p-8">

            <div className="max-w-6xl mx-auto">

                <div className="mb-8">
                    <p className="text-indigo-600 font-semibold mb-2">
                        TASK MANAGEMENT
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                        My Tasks
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Organize your work and manage your daily activities.
                    </p>
                </div>

                {/* Summary Cards */}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-indigo-500">
                        <p className="text-gray-500">Total Tasks</p>
                        <h2 className="text-3xl font-bold text-indigo-600 mt-2">
                            {tasks.length}
                        </h2>
                    </div>

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-orange-500">
                        <p className="text-gray-500">Pending Tasks</p>
                        <h2 className="text-3xl font-bold text-orange-500 mt-2">
                            {pendingTasks}
                        </h2>
                    </div>

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-green-500">
                        <p className="text-gray-500">Completed Tasks</p>
                        <h2 className="text-3xl font-bold text-green-600 mt-2">
                            {completedTasks}
                        </h2>
                    </div>

                </div>

                {/* Add / Edit Task Form */}

                <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

                    <h2 className="text-xl font-bold text-gray-800 mb-5">
                        {editId ? "Edit Task" : "Create New Task"}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <input
                            className="border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400"
                            type="text"
                            placeholder="Enter task title"
                            value={title}
                            onChange={(e)=>setTitle(e.target.value)}
                        />

                        <input
                            className="border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400"
                            type="date"
                            value={dueDate}
                            onChange={(e)=>setDueDate(e.target.value)}
                        />

                        <textarea
                            className="border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400 md:col-span-2"
                            placeholder="Enter task description"
                            rows="3"
                            value={description}
                            onChange={(e)=>setDescription(e.target.value)}
                        />

                    </div>

                    <div className="flex gap-3 mt-5">

                        {editId ? (
                            <>
                                <button
                                    className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600"
                                    onClick={updateTask}
                                >
                                    Update Task
                                </button>

                                <button
                                    className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
                                    onClick={cancelEdit}
                                >
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <button
                                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
                                onClick={createTask}
                            >
                                + Add Task
                            </button>
                        )}

                    </div>

                </div>

                {/* Task List */}

                <div className="bg-white rounded-2xl shadow-lg p-6">

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

                        <h2 className="text-xl font-bold text-gray-800">
                            My Task List
                        </h2>

                        <button
                            className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
                            onClick={getTasks}
                        >
                            View Tasks
                        </button>

                    </div>

                    {showTasks && (
                        <>
                            {/* Search and Filter */}

                            <div className="flex flex-col md:flex-row gap-3 mb-5">

                                <input
                                    className="border rounded-lg p-3 flex-1 outline-none focus:ring-2 focus:ring-indigo-400"
                                    type="text"
                                    placeholder="Search tasks by title..."
                                    value={search}
                                    onChange={(e)=>setSearch(e.target.value)}
                                />

                                <select
                                    className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400"
                                    value={filterStatus}
                                    onChange={(e)=>setFilterStatus(e.target.value)}
                                >
                                    <option value="All">All Tasks</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Completed">Completed</option>
                                </select>

                            </div>

                            {/* Table */}

                            <div className="overflow-x-auto">

                                <table className="w-full text-left">

                                    <thead className="bg-indigo-50 text-indigo-800">
                                        <tr>
                                            <th className="p-4">Title</th>
                                            <th className="p-4">Description</th>
                                            <th className="p-4">Due Date</th>
                                            <th className="p-4">Status</th>
                                            <th className="p-4">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {filteredTasks.length > 0 ? (
                                            filteredTasks.map((task)=>{
                                                return (
                                                    <tr
                                                        key={task._id}
                                                        className="border-b hover:bg-indigo-50"
                                                    >
                                                        <td className="p-4 font-semibold text-gray-800">
                                                            {task.title}
                                                        </td>

                                                        <td className="p-4 text-gray-600">
                                                            {task.description}
                                                        </td>

                                                        <td className="p-4 text-gray-600">
                                                            {new Date(task.dueDate).toLocaleDateString()}
                                                        </td>

                                                        <td className="p-4">
                                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                                                task.status === "Completed"
                                                                ? "bg-green-100 text-green-700"
                                                                : "bg-orange-100 text-orange-700"
                                                            }`}>
                                                                {task.status}
                                                            </span>
                                                        </td>

                                                        <td className="p-4">
                                                            <div className="flex gap-2">

                                                                <button
                                                                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                                                                    onClick={()=>editTask(task)}
                                                                >
                                                                    Edit
                                                                </button>

                                                                <button
                                                                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                                                    onClick={()=>deleteTask(task._id)}
                                                                >
                                                                    Delete
                                                                </button>
                                                                {task.status === "Pending" && (
    <button
        className="bg-green-600 text-white px-3 py-1 rounded"
        onClick={() => completeTask(task)}
    >
        Mark as Completed
    </button>
)}

                                                            </div>
                                                        </td>
                                                    </tr>
                                                )
                                            })
                                        ) : (
                                            <tr>
                                                <td colSpan="5" className="p-6 text-center text-gray-500">
                                                    No tasks found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>

                                </table>

                            </div>
                        </>
                    )}

                    {!showTasks && (
                        <div className="text-center py-10 text-gray-500">
                            Click View Tasks to see your tasks.
                        </div>
                    )}

                </div>

            </div>

        </div>
    )
};

export default Tasks;

