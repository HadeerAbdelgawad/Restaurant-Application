import axios from "axios";

export function getAllProducts(){
    return axios.get('https://www.themealdb.com/api/json/v1/1/search.php?f=c')
}

export function searchProducts(name){
    return axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`)
}