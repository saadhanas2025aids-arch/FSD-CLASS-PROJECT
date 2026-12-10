import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";

function Dashboard() {
    const location = useLocation();
    const navigate = useNavigate();

    const [userdata, setUserdata] = useState({});
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        if(location.state){
            setUserdata(location.state);
        }

        getTasks();
    }, []);

    async function getTasks(){
        try{
            const response = await API.get("/api/tasks/gettasks");
            setTasks(response.data.data);
        }
        catch(error){
            console.log(error);
        }
    }

    const pendingTasks = tasks.filter(
        (task) => task.status === "Pending"
    ).length;

    const completedTasks = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 p-4 md:p-8">

            <div className="max-w-6xl mx-auto">

                {/* Welcome Section */}

                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-5 md:p-6 text-white shadow-lg mb-7">

                    <p className="text-indigo-100 text-sm mb-1">
                        YOUR PERSONAL WORKSPACE
                    </p>

                    <h1 className="text-2xl md:text-3xl font-bold">
                        Welcome, {userdata.username || "User"}
                    </h1>

                    <p className="mt-2 text-sm text-indigo-100">
                        Manage your tasks and stay productive every day.
                    </p>

                    <button
                        className="bg-white text-indigo-700 text-sm font-semibold px-4 py-2 rounded-lg mt-4 hover:bg-indigo-50"
                        onClick={() => navigate("/tasks")}
                    >
                        Manage My Tasks
                    </button>

                </div>

                {/* Dashboard Overview */}

                <h2 className="text-2xl font-bold text-gray-800 mb-5">
                    Dashboard Overview
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

                    <div className="bg-white p-6 rounded-xl shadow border-l-4 border-indigo-500">
                        <p className="text-gray-500">Total Tasks</p>
                        <h2 className="text-3xl font-bold text-indigo-600 mt-2">
                            {tasks.length}
                        </h2>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow border-l-4 border-orange-500">
                        <p className="text-gray-500">Pending Tasks</p>
                        <h2 className="text-3xl font-bold text-orange-500 mt-2">
                            {pendingTasks}
                        </h2>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow border-l-4 border-green-500">
                        <p className="text-gray-500">Completed Tasks</p>
                        <h2 className="text-3xl font-bold text-green-600 mt-2">
                            {completedTasks}
                        </h2>
                    </div>

                </div>

                {/* Recent Tasks and Quick Actions */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="bg-white p-6 rounded-xl shadow">

                        <h2 className="text-xl font-bold text-gray-800 mb-3">
                            Recent Tasks
                        </h2>

                        {tasks.length > 0 ? (
                            tasks.slice(-3).reverse().map((task) => (
                                <div
                                    key={task._id}
                                    className="border-b py-3 flex justify-between gap-3"
                                >
                                    <div>
                                        <p className="font-semibold text-gray-800">
                                            {task.title}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            {new Date(task.dueDate).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <span className={`text-sm font-semibold ${
                                        task.status === "Completed"
                                        ? "text-green-600"
                                        : "text-orange-500"
                                    }`}>
                                        {task.status}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500">
                                No tasks available. Create your first task!
                            </p>
                        )}

                        <button
                            className="text-indigo-600 font-semibold mt-4 hover:underline"
                            onClick={() => navigate("/tasks")}
                        >
                            View All Tasks
                        </button>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">
                            Quick Actions
                        </h2>
                        <button
                            className="w-full bg-indigo-600 text-white p-4 rounded-lg mb-3 hover:bg-indigo-700"
                            onClick={() => navigate("/tasks")}
                        >
                            + Create New Task
                        </button>
                        <button
                            className="w-full bg-purple-100 text-purple-700 p-4 rounded-lg hover:bg-purple-200"
                            onClick={() => navigate("/tasks")}
                        >
                            View My Task List
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}
export default Dashboard;
