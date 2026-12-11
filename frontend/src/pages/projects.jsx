
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Projects(){

    const navigate = useNavigate();

    const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");
    const [dueDate,setDueDate] = useState("");
    const [status,setStatus] = useState("Planning");

    const [projects,setProjects] = useState([]);
    const [showProjects,setShowProjects] = useState(false);
    const [editId,setEditId] = useState("");
    const [search,setSearch] = useState("");
    const [filterStatus,setFilterStatus] = useState("All");

    const [teams,setTeams] = useState([]);
    const [selectedTeams,setSelectedTeams] = useState({});

    // Create Project
    async function createProject(){
        try{
            const response = await API.post("/api/projects/createproject", {
                title,
                description,
                dueDate
            });

            console.log(response.data);

            setTitle("");
            setDescription("");
            setDueDate("");

            alert("Project created successfully");

            if(showProjects){
                getProjects();
            }

        }catch(error){
            alert(error.response?.data?.message || "Unable to create project");
        }
    }

    // Get Projects
    async function getProjects(){
        try{
            const response = await API.get("/api/projects/getprojects");

            setProjects(response.data.data);
            setShowProjects(true);

            getTeams();

        }catch(error){
            alert(error.response?.data?.message || "Unable to fetch projects");
        }
    }

    // Get Teams
    async function getTeams(){
        try{
            const response = await API.get("/api/teams/get");
            setTeams(response.data.data);
        }catch(error){
            console.log("Get Teams Error:", error);
            alert(error.response?.data?.message || "Unable to fetch teams");
        }
    }

    // Allocate Team
    async function allocateTeam(projectId){
        const teamId = selectedTeams[projectId];

        if(!teamId){
            alert("Please select a team");
            return;
        }

        try{
            const response = await API.put(
                `/api/projects/allocateteam/${projectId}`,
                { teamId }
            );

            alert(response.data.message);

            getProjects();

        }catch(error){
            alert(error.response?.data?.message || "Unable to allocate team");
        }
    }

    // Edit Project
    function editProject(project){
        setEditId(project._id);
        setTitle(project.title);
        setDescription(project.description);
        setDueDate(project.dueDate.split("T")[0]);
        setStatus(project.status);
    }

    // Update Project
    async function updateProject(){
        try{
            const response = await API.put(
                `/api/projects/updateproject/${editId}`,
                {
                    title,
                    description,
                    dueDate,
                    status
                }
            );

            console.log(response.data);

            cancelEdit();
            getProjects();

        }catch(error){
            alert(error.response?.data?.message || "Unable to update project");
        }
    }

    // Delete Project
    async function deleteProject(id){
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if(confirmDelete){
            try{
                const response = await API.delete(
                    `/api/projects/deleteproject/${id}`
                );

                console.log(response.data);
                getProjects();

            }catch(error){
                alert(error.response?.data?.message || "Unable to delete project");
            }
        }
    }

    // Cancel Edit
    function cancelEdit(){
        setEditId("");
        setTitle("");
        setDescription("");
        setDueDate("");
        setStatus("Planning");
    }

    // Search and Filter
    const filteredProjects = projects.filter((project)=>{
        const matchesSearch = project.title.toLowerCase().includes(search.toLowerCase());

        const matchesStatus = filterStatus === "All" ||
            project.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    // Project Statistics
    const planningProjects = projects.filter(
        (project)=>project.status === "Planning"
    ).length;

    const ongoingProjects = projects.filter(
        (project)=>project.status === "In Progress"
    ).length;

    const completedProjects = projects.filter(
        (project)=>project.status === "Completed"
    ).length;

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 p-4 md:p-8">

            <div className="max-w-6xl mx-auto">

                <div className="mb-8">
                    <p className="text-indigo-600 font-semibold mb-2">
                        PROJECT MANAGEMENT
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                        My Projects
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Plan, track and manage your projects.
                    </p>
                </div>

                {/* Summary Cards */}

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-indigo-500">
                        <p className="text-gray-500">Total Projects</p>
                        <h2 className="text-3xl font-bold text-indigo-600 mt-2">
                            {projects.length}
                        </h2>
                    </div>

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-blue-500">
                        <p className="text-gray-500">Planning</p>
                        <h2 className="text-3xl font-bold text-blue-600 mt-2">
                            {planningProjects}
                        </h2>
                    </div>

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-orange-500">
                        <p className="text-gray-500">In Progress</p>
                        <h2 className="text-3xl font-bold text-orange-500 mt-2">
                            {ongoingProjects}
                        </h2>
                    </div>

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-green-500">
                        <p className="text-gray-500">Completed</p>
                        <h2 className="text-3xl font-bold text-green-600 mt-2">
                            {completedProjects}
                        </h2>
                    </div>

                </div>

                {/* Add / Edit Project */}

                <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

                    <h2 className="text-xl font-bold text-gray-800 mb-5">
                        {editId ? "Edit Project" : "Create New Project"}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <input
                            className="border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400"
                            type="text"
                            placeholder="Enter project title"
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
                            placeholder="Enter project description"
                            rows="3"
                            value={description}
                            onChange={(e)=>setDescription(e.target.value)}
                        />

                        <select
                            className="border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400 md:col-span-2"
                            value={status}
                            onChange={(e)=>setStatus(e.target.value)}
                        >
                            <option value="Planning">Planning</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>

                    </div>

                    <div className="flex gap-3 mt-5">

                        {editId ? (
                            <>
                                <button
                                    className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600"
                                    onClick={updateProject}
                                >
                                    Update Project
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
                                onClick={createProject}
                            >
                                + Add Project
                            </button>
                        )}

                    </div>

                </div>

                {/* Project List */}

                <div className="bg-white rounded-2xl shadow-lg p-6">

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

                        <h2 className="text-xl font-bold text-gray-800">
                            My Project List
                        </h2>

                        <button
                            className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
                            onClick={getProjects}
                        >
                            View Projects
                        </button>

                    </div>

                    {showProjects && (
                        <>

                            {/* Search and Filter */}

                            <div className="flex flex-col md:flex-row gap-3 mb-5">

                                <input
                                    className="border rounded-lg p-3 flex-1 outline-none focus:ring-2 focus:ring-indigo-400"
                                    type="text"
                                    placeholder="Search projects..."
                                    value={search}
                                    onChange={(e)=>setSearch(e.target.value)}
                                />

                                <select
                                    className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400"
                                    value={filterStatus}
                                    onChange={(e)=>setFilterStatus(e.target.value)}
                                >
                                    <option value="All">All Projects</option>
                                    <option value="Planning">Planning</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>

                            </div>

                            {/* Projects Table */}

                            <div className="overflow-x-auto">

                                <table className="w-full text-left">

                                    <thead className="bg-indigo-50 text-indigo-800">
                                        <tr>
                                            <th className="p-4">Title</th>
                                            <th className="p-4">Description</th>
                                            <th className="p-4">Due Date</th>
                                            <th className="p-4">Status</th>
                                            <th className="p-4">Assigned Team</th>
                                            <th className="p-4">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {filteredProjects.length > 0 ? (
                                            filteredProjects.map((project)=>{
                                                return (
                                                    <tr
                                                        key={project._id}
                                                        className="border-b hover:bg-indigo-50"
                                                    >

                                                        <td className="p-4 font-semibold text-gray-800">
                                                            {project.title}
                                                        </td>

                                                        <td className="p-4 text-gray-600">
                                                            {project.description}
                                                        </td>

                                                        <td className="p-4 text-gray-600">
                                                            {new Date(project.dueDate).toLocaleDateString()}
                                                        </td>

                                                        <td className="p-4">
                                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                                                project.status === "Completed"
                                                                ? "bg-green-100 text-green-700"
                                                                : project.status === "In Progress"
                                                                ? "bg-orange-100 text-orange-700"
                                                                : "bg-blue-100 text-blue-700"
                                                            }`}>
                                                                {project.status}
                                                            </span>
                                                        </td>

                                                        {/* Assigned Team */}

                                                        <td className="p-4">
                                                            <div className="flex flex-col gap-2">

                                                                <select
                                                                    className="border rounded p-2"
                                                                    value={selectedTeams[project._id] || (project.teamId || "")}
                                                                    onChange={(e)=>setSelectedTeams({
                                                                        ...selectedTeams,
                                                                        [project._id]: e.target.value
                                                                    })}
                                                                >
                                                                    <option value="">Select Team</option>

                                                                    {teams.map((team)=>{
                                                                        return (
                                                                            <option key={team._id} value={team._id}>
                                                                                {team.name}
                                                                            </option>
                                                                        )
                                                                    })}

                                                                </select>

                                                                <button
                                                                    className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700"
                                                                    onClick={()=>allocateTeam(project._id)}
                                                                >
                                                                    Allocate
                                                                </button>

                                                            </div>
                                                        </td>

                                                        {/* Actions */}

                                                        <td className="p-4">
                                                            <div className="flex flex-wrap gap-2">

                                                                <button
                                                                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                                                                    onClick={()=>editProject(project)}
                                                                >
                                                                    Edit
                                                                </button>

                                                                <button
                                                                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                                                    onClick={()=>deleteProject(project._id)}
                                                                >
                                                                    Delete
                                                                </button>

                                                                <button
                                                                    className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700"
                                                                    onClick={() => navigate(`/projects/${project._id}/tasks`)}
                                                                >
                                                                    View Tasks
                                                                </button>

                                                            </div>
                                                        </td>

                                                    </tr>
                                                )
                                            })
                                        ) : (
                                            <tr>
                                                <td colSpan="6" className="p-6 text-center text-gray-500">
                                                    No projects found.
                                                </td>
                                            </tr>
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        </>
                    )}

                    {!showProjects && (
                        <div className="text-center py-10 text-gray-500">
                            Click View Projects to see your projects.
                        </div>
                    )}

                </div>

            </div>

        </div>
    );
}

export default Projects;
