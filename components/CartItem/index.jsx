import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';


export default function CartItem({ item, index, removeItem }) {
    return (
        <View key={index} className='w-full flex flex-row justify-around items-start gap-5'>
            <View className='bg-[#e5e5e5] p-2 rounded-xl'>
                <Image source={{ uri: item.strMealThumb }} className='w-32 h-32 rounded-full' />
            </View>
            <View className='gap-5'>
                <Text className='font-bold text-lg'>{item.strMeal}</Text>
                <Text className='font-semibold'>${item.idMeal}</Text>
                <View className='flex flex-row gap-3'>
                    <FontAwesome6 name="circle-plus" size={24} color="black" />
                    <Text className='text-orange-500 text-lg'>{item.quantity}</Text>
                    <FontAwesome6 name="circle-minus" size={24} color="black" />
                </View>
            </View>
            <TouchableOpacity onPress={() => { removeItem(item.idMeal) }}>
                <Ionicons name="close-circle" size={24} color="red" />
            </TouchableOpacity>
        </View>

    )
}