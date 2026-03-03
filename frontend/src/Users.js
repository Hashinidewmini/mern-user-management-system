import { Box } from "@mui/material";
import UserForm from "./UserForm";
import UsersTable from "./UsersTable";
import Axios from "axios";
import { useEffect, useState } from "react";


const Users = () => {
    const [users, setUsers] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [isEdit, setisEdit] = useState(false);
    const [selectedUser, setSelectedUser] = useState({});

    useEffect(() => {
        getUsers();
    }, []); //[] means that the effect will only run once when the component mounts, and it won't run again on subsequent renders. 
            // This is useful for fetching data or performing other side effects that should only happen once.


    // API integration to fetch users from the backend        
    const getUsers = () => {
        Axios.get('http://localhost:3001/api/users')
            .then(response => {
                setUsers(response.data?.response || []); // If response.data.response is undefined, set users to an empty array
            })  
            .catch(error => {
                console.error('Axios Error:', error);
            });   
    }  

    const addUser = (data) => {
        setSubmitted(true);
        const payload = {
            id: data.id,
            name: data.name,
        }
        Axios.post('http://localhost:3001/api/createusers', payload)
        .then(response => {
            getUsers();
            setSubmitted(false);
            isEdit(false); //state cleanup
        })  
        .catch(error => {
            console.error('Axios Error:', error);
        }); 
    }

    const updateUser = (data) => {
        setSubmitted(true);
        const payload = {
            id: data.id,
            name: data.name,
        }
        Axios.post('http://localhost:3001/api/updateusers', payload)
        .then(response => {
            getUsers();
            setSubmitted(false);
            isEdit(false); //state cleanup
        })  
        .catch(error => {
            console.error('Axios Error:', error);
        }); 
    }

    const deleteUser = (data) => {
        Axios.post('http://localhost:3001/api/deleteusers', data)
        .then(response => {
            getUsers();
        })  
        .catch(error => {
            console.error('Axios Error:', error);
        }); 
    }


          
    return(
        <Box
            sx={{
                width: 'calc(100% - 100px)',
                margin: 'auto',
                marginTop: '100px',
            }}>
            <UserForm 
               addUser={addUser} 
               updateUser={updateUser}
               submitted={submitted}
               data={selectedUser}
               isEdit={isEdit}
            />
            <UsersTable  
               rows={users} 
               selectedUser={data => {
                setSelectedUser(data);
                setisEdit(true);    
               }}
               deleteUser={data => window.confirm('Are you sure ?') && deleteUser(data)}
               
            /> 
        </Box>
        
    );
}

export default Users;