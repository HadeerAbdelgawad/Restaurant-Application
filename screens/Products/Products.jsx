import { ActivityIndicator, FlatList, ScrollView, StatusBar, StyleSheet, TextInput, View } from "react-native";
import Feather from '@expo/vector-icons/Feather';
import { getAllProducts, searchProducts } from "Api/products.API";
import { useEffect, useState } from "react";
import ProductCard from "components/ProductCard";

export default function Products({navigation}) {

    const [meals, setMeals] = useState([])
    const [loading, setLoading] = useState(false)
    const [refreshing, setRefreshing] = useState(false)


    async function displayProducts() {
        try {
            setLoading(true)
            const res = await getAllProducts()
            console.log('====================================');
            // console.log('Meals', res.data.meals);
            let mealsList = res.data.meals
            setMeals(mealsList)
        } catch (err) {
            console.log('====================================');
            console.log(err);
            console.log('====================================');
        } finally {
            setLoading(false)
        }

    }

    async function handleRefreshing() {
        setRefreshing(true)
        await displayProducts()
        setRefreshing(false)
    }

    async function searchByName(name) {
        try {
            setLoading(true)
            if (!name.trim()) {
                displayProducts()
                return
            }

            if (name.length < 2) return
            let res = await searchProducts(name)
            // console.log('Search result', res.data.meals);
            setMeals(res.data.meals || [])
        } catch (err) {
            console.log('Search error', err);

        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        displayProducts()
    }, [])
    return (
        <>
            <View>
                <StatusBar translucent={false} />
                <View className="gap-20 p-5">
                    <View className="text-center">
                        <View className="flex flex-row items-center p-3 bg-gray-200 rounded-lg">
                            <Feather name="search" size={24} color="black" />
                            <TextInput className="w-full" placeholder="Search dishes, restaurants"
                                placeholderTextColor={'grey'}
                                keyboardType="web-search"
                                returnKeyType="search"
                                onChangeText={(value) => searchByName(value)}
                            />
                        </View>
                    </View>
                </View>
                {loading && <View className="justify-center items-center"><ActivityIndicator size={50} /></View>}

                <View className="pe-3 justify-center">
                    <FlatList
                        data={meals}
                        keyExtractor={(item) => item.idMeal}
                        renderItem={({ item }) => {
                            return (<ProductCard product={item} navigation={navigation} />)
                        }}
                        numColumns={2}
                        refreshing={refreshing}
                        onRefresh={handleRefreshing}
                    />
                </View>


            </View>

        </>)
}

