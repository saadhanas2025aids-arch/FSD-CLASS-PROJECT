{/*import { useEffect, useState } from "react";
import API from "../../components/FormSchema/api";


function AdminDashboard() {
    const[userdata,setUserdata]=useState([])
    useEffect(()=>{
        const getdata=async()=>{
            try{
                const response = await API.get("/api/user/getusers")
                if(response.data.success===true){
                    setUserdata(response.data.data)
                }else{
                    console.log(response.data.message)
                }
            }catch(error){
                console.error(error.response.data)
            }
        }
        getdata()
    },[])
    return ( 
        <div>
            <h1>ADMIN DASHBOARD</h1>
            <table>
                <thead>
                    <tr>
                    <th>S.NO</th>
                    <th>USER ID</th>
                    <th>NAME</th>
                    <th>EMAIL</th>
                    <th>AGE</th>
                    </tr>
                </thead>
                <tbody>
                    {userdata.map((user,index)=>(
                        <tr key={user._id}>
                            <td>{index+1}</td>
                            <td>{user._id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
     );
}

export default AdminDashboard;*/}

function AdminDashboard() {
    return ( 
        <div>Admin Dashboard</div>
     );
}

export default AdminDashboard;