import { View, Text, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProductCard({ product, navigation }) {
  console.log(navigation);
  const [cartItem, setCartItem] = useState([])
  // const navigation = route.params.navigation
  // console.log(product);

  async function addToCart(item) {
    try {
      let existItem = await AsyncStorage.getItem('Cart')
      let currentCart = existItem ? JSON.parse(existItem) : []
      if (!Array.isArray(currentCart)) {
        currentCart = []
      }

      const existIndex = currentCart.findIndex(cartItem => cartItem.idMeal == item.idMeal)
      if (existIndex !== -1) {
        currentCart[existIndex].quantity += 1
      } else {
        currentCart.push({ ...item, quantity: 1 })
      }

      await AsyncStorage.setItem("Cart", JSON.stringify(currentCart))
      console.log('Item Added to cart');

    } catch (error) {
      console.log(error);

    }
  }

  return (
    <View className='w-2/4 border-1 rounded-md p-2 justify-center overflow-hidden'>
      <View className='relative'>
        <Image source={{ uri: product.strMealThumb }} className='w-full h-48 items-center rounded-md ' />
        <TouchableOpacity className='absolute top-2 left-2'
          onPress={() => navigation.navigate('details', { product: product })}>
          <MaterialCommunityIcons name="eye" size={20} color="white" className=' bg-gray-600 rounded-full p-1' />
        </TouchableOpacity>
      </View>

      <Text className='font-bold'>{product.strMeal}</Text>

      <View className='flex flex-row justify-between items-center'>
        <Text className='text-gray-500 text-sm'>{product.strCategory}</Text>
        <TouchableOpacity onPress={() => { addToCart(product) }} className='rounded-full bg-orange-600 py-1 px-2'>
          <FontAwesome5 name="plus" size={15} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  )
}