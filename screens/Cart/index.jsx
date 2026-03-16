import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import ProductCard from 'components/ProductCard';
import Ionicons from '@expo/vector-icons/Ionicons';
import CardItem from 'components/CardItem';
import CartItem from 'components/CartItem';
import { theme } from 'Context/ThemeContext';

export default function Cart({ navigation }) {
    const [cart, setCart] = useState([])

    async function loadCart() {
        try {
            const data = await AsyncStorage.getItem('Cart')
            if (data) {
                const parsed = JSON.parse(data)
                setCart(Array.isArray(parsed) ? parsed : []);
            }
        } catch (error) {
            console.error('Failed to load cart:', error);

        }
    }
    async function removeItem(idMeal) {
        try {
            const updatedCart = cart.filter(item => item.idMeal !== idMeal)
            await AsyncStorage.setItem('Cart', JSON.stringify(updatedCart))
            setCart(updatedCart)
        } catch (error) {
            console.error('Failed to remove item:', error)
        }
    }


    useEffect(() => {

        loadCart()
    }, [])


    return (
        <ScrollView className={`p-4 gap-5`}>
            <View className='flex flex-row items-center justify-between gap-3 mb-4'>
                <View className='flex flex-row items-center gap-3'>
                    <View className="bg-[#e5e5e5] rounded-full px-3 py-3 items-center justify-center">
                        <TouchableOpacity onPress={() => navigation.pop()}>
                            <MaterialIcons name="arrow-back-ios" size={20} color="black" />
                        </TouchableOpacity>
                    </View>
                    <View><Text>Cart</Text></View>

                </View>


            </View>
            <View className='gap-3'>
                {cart.map((item, index) => {
                    return (
                        <CartItem item={item} key={index} removeItem={removeItem} />
                    )
                })}

            </View>

        </ScrollView>
    )
}