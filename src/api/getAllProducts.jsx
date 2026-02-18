import axios from "axios";

const Base_URL = 'https://dummyjson.com/products';

export const getAllProducts = async (limit = 0, skip = 0) => {
    try {
        const response = await axios.get(`${Base_URL}?limit=${limit}&skip=${skip}`);
        return response.data;
    } catch (error) {
        console.error(error);
        return { products: [], total: 0 };
    }
}