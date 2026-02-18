import axios from "axios";

const Base_URL = 'https://dummyjson.com/products/categories';

export const getAllCategories = async () => {
    try {
        const response = await axios.get(Base_URL);
        return response.data;
    } catch (error) {
        console.error(error);
        return [];
    }
}
