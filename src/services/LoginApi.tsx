import axios from 'axios';

const backendURL = "";

interface loginUserData {
    email: string;
    password: string;
}

const loginUserAPI = async(data: loginUserData) =>{

    console.log("data to be login for user", data);

try{
    const responseLogin = await axios.post(`${backendURL}/login-user`,data,{
        headers:{
            "Content-Type": "application/json"           
        }
    })

    return responseLogin.data;

}catch(error:any){
    console.log("error");

}


}

export default loginUserAPI;