
import { useState, useEffect } from "react";
import API from "../components/api";

function Team() {

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [teams, setTeams] = useState([]);
    const [email, setEmail] = useState("");
    const [selectedTeam, setSelectedTeam] = useState("");

    // Get Teams
    const getTeams = async () => {
        try {
            const res = await API.get("/api/teams/get");
            setTeams(res.data.data);
        } catch (error) {
            console.log("Get Teams Error:");

            if (error.response) {
                console.log(error.response.data);
                alert(error.response.data.message || "Unable to fetch teams");
            } else {
                console.log(error.message);
                alert("Server connection failed");
            }
        }
    };

    useEffect(() => {
        getTeams();
    }, []);

    // Create Team
    const createTeam = async () => {

        if (!name.trim()) {
            alert("Please enter team name");
            return;
        }

        try {
            const res = await API.post("/api/teams/create", {
                name,
                description
            });

            alert(res.data.message);

            setName("");
            setDescription("");

            await getTeams();

        } catch (error) {
            console.log("Create Team Error:");

            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert("Server connection failed");
            }
        }
    };

    // Add Member
    const addMember = async () => {

        if (!selectedTeam || !email.trim()) {
            alert("Select a team and enter email");
            return;
        }

        try {
            const res = await API.post(
                `/api/teams/${selectedTeam}/addmember`,
                { email }
            );

            alert(res.data.message);

            setEmail("");
            setSelectedTeam("");

            await getTeams();

        } catch (error) {
            console.log("Add Member Error:");

            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert("Server connection failed");
            }
        }
    };

    // Delete Team
    const deleteTeam = async (id) => {

        if (!window.confirm("Are you sure you want to delete this team?")) {
            return;
        }

        try {
            const res = await API.delete(`/api/teams/${id}`);

            alert(res.data.message);

            await getTeams();

        } catch (error) {
            console.log("Delete Team Error:");

            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert("Server connection failed");
            }
        }
    };

    // Remove Member
    const removeMember = async (teamId, userId) => {

        if (!window.confirm("Remove this member?")) {
            return;
        }

        try {
            const res = await API.delete(
                `/api/teams/${teamId}/removemember`,
                {
                    data: { userId }
                }
            );

            alert(res.data.message);

            await getTeams();

        } catch (error) {
            console.log("Remove Member Error:");

            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert("Server connection failed");
            }
        }
    };

    return (
        <div className="p-6 bg-gray-100 min-h-screen">

            <h1 className="text-3xl font-bold text-blue-800 mb-6">
                Teams
            </h1>

            {/* Create Team */}
            <div className="bg-white p-5 rounded-lg shadow mb-6">

                <h2 className="text-xl font-bold mb-4">
                    Create Team
                </h2>

                <input
                    className="border p-2 w-full mb-3 rounded"
                    placeholder="Enter Team Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <textarea
                    className="border p-2 w-full mb-3 rounded"
                    placeholder="Enter Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button
                    onClick={createTeam}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
                >
                    Create Team
                </button>

            </div>

            {/* Add Member */}
            <div className="bg-white p-5 rounded-lg shadow mb-6">

                <h2 className="text-xl font-bold mb-4">
                    Add Team Member
                </h2>

                <select
                    className="border p-2 w-full mb-3 rounded"
                    value={selectedTeam}
                    onChange={(e) => setSelectedTeam(e.target.value)}
                >
                    <option value="">Select Team</option>

                    {teams.map((team) => (
                        <option key={team._id} value={team._id}>
                            {team.name}
                        </option>
                    ))}

                </select>

                <input
                    className="border p-2 w-full mb-3 rounded"
                    placeholder="Enter Registered Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button
                    onClick={addMember}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
                >
                    Add Member
                </button>

            </div>

            {/* Display Teams */}
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
                My Teams ({teams.length})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {teams.map((team) => (

                    <div
                        key={team._id}
                        className="bg-white p-5 rounded-lg shadow"
                    >

                        <h2 className="text-xl font-bold text-blue-700">
                            {team.name}
                        </h2>

                        <p className="text-gray-600 my-2">
                            {team.description}
                        </p>

                        <p className="font-semibold">
                            Leader: {team.leader ? team.leader.name : "Unknown"}
                        </p>

                        <h3 className="font-bold mt-4 mb-2">
                            Members ({team.members.length})
                        </h3>

                        {team.members.map((member) => (

                            <div
                                key={member._id}
                                className="flex justify-between items-center border-b py-2 gap-2"
                            >

                                <span className="text-sm">
                                    {member.name} ({member.email})
                                </span>

                                {team.leader &&
                                    team.leader._id !== member._id && (
                                    <button
                                        onClick={() =>
                                            removeMember(team._id, member._id)
                                        }
                                        className="text-red-600 hover:text-red-800"
                                    >
                                        Remove
                                    </button>
                                )}

                            </div>

                        ))}

                        <button
                            onClick={() => deleteTeam(team._id)}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded mt-4"
                        >
                            Delete Team
                        </button>

                    </div>

                ))}

                {teams.length === 0 && (
                    <p className="text-gray-500">
                        No teams created yet. Create your first team!
                    </p>
                )}

            </div>

        </div>
    );
}

export default Team;
