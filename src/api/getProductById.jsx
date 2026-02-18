import axios from "axios";

const Base_URL = 'https://dummyjson.com/products';

export const getProductById = async (id) => {
    try {
        const response = await axios.get(`${Base_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(error);
        return null;
    }
}
