import axios from "axios";
const backendURL ="";


export const userDashboardAPI = async() => {
 
    try{
        const data = await axios.get(`${backendURL}/get-user-data`,{ 
            headers:{
                Authorization: `Bearer`
            }
        })
        return data

    }catch(error){
            console.error("Error in fetching user dashboard data", error);
    }
}

