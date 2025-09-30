import axios from "axios";


const BASE_URL='https://neptunbk.vercel.app';

async function getAllProducts() {
    const res=await axios.get(`${BASE_URL}/products`)
    return res.data.products
}

async function getAllCategories() {
    const res=await axios.get(`${BASE_URL}/slider`)
    return res.data
}

async function getAllCategoriesById(id) {
    const res=await axios.get(`${BASE_URL}/categories/${id}`)
    return res.data.subcategory
}

async function getProductsByCategId(id) {
    const res=await axios.get(`${BASE_URL}/products/category/${id}`)
    return res.data.products
}

export{
    getAllProducts,getAllCategories,
    getAllCategoriesById,getProductsByCategId
}