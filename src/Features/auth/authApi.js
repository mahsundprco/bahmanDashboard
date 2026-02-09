import axios from  '../../shared/api/axios'
export const LoginUser = async (data)=>{
    const response= await axios.post('/auth/login',data);
    return response.data;
}