import axios from "axios";

const Base_URL = 'https://dummyjson.com/products/category';

export const getProductsByCategory = async (category, limit = 0, skip = 0) => {
    try {
        const response = await axios.get(`${Base_URL}/${category}?limit=${limit}&skip=${skip}`);
        return response.data;
    } catch (error) {
        console.error(error);
        return { products: [], total: 0 };
    }
}
