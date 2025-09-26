import axios from "axios";
import { API } from "./url";


export const registerUser = async (registerData) => {
    try {
        const response = await axios.post(`${API}/register`, registerData);
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.error("Error  ### :", error);
        throw error.response?.data;
        
    }
}


