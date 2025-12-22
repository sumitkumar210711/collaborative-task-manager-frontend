import axios from 'axios';

const backendURL = "";

interface registerData {
    name: String;
    email: string;
    password: string;
}

const registerUserAPI = async(data: registerData) =>{

    console.log("data to be inserted for user", data);

try{
    const responseRegister = await axios.post(`${backendURL}/register-user`,data,{
        headers:{
            "Content-Type": "application/json"           
        }
    })

    return responseRegister.data;

}catch(error:any){
    console.log("error");

}


}

export default registerUserAPI;