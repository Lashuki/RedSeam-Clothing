import axios from "axios";
import { API } from "./url";

export const auth = async(authorData)=> {
    try {
        const response = await axios.post(`${API}/login`, authorData);
        console.log(response)
        return response.data
        
    } catch (error) {
        throw(error)
    }
}