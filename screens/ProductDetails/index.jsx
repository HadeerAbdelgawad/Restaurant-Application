import { View, Text, TouchableOpacity, Image, ScrollView, Linking } from 'react-native'
import React from 'react'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';

export default function ProductDetails({ route, navigation }) {
  // console.log('Product Details ==================', route.params?.product);
  const product = route.params?.product

  return (
    <ScrollView className='p-4'>
      <View className='flex flex-row items-center justify-start gap-3'>

        <View className="bg-[#e5e5e5] rounded-full px-3 py-3 items-center justify-center">
          <TouchableOpacity onPress={() => navigation.pop()}>
            <MaterialIcons name="arrow-back-ios" size={20} color="black" />
          </TouchableOpacity>
        </View>

        <Text>Details</Text>
      </View>

      <View className='min-w-full'>
        <View className='w-full rounded-xl bg-gradient-to-r from-orange-200 to-orange-500 items-center justify-center p-4'>
          <Image
            source={{ uri: product.strMealThumb }}
            className='w-full h-48 rounded-xl pb-5'
            resizeMode="cover"
          />
        </View>
        <Text className='font-bold text-xl'>{product.strMeal}</Text>
        <View className='flex flex-row gap-4 my-2'>
          <View className='justify-center items-center'>
            <Text className='font-semibold text-md text-orange-400'>Category</Text>
            <Text>{product.strCategory}</Text>
          </View>
          <View className='justify-center items-center'>
            <Text className='font-semibold text-md text-orange-400'>Area</Text>
            <Text>{product.strArea}</Text>
          </View>
        </View>
        <View className='flex flex-row gap-2 items-center'>
          <Entypo name="youtube" size={24} color="red" />
          <Text>Youtybe Link:</Text>

        </View>
        <Text className='text-blue-700 underline'
          onPress={() => {
            const url = product.strYoutube
            Linking.canOpenURL(url)
              .then((supported) => {
                if (supported) {
                  Linking.openURL(url);
                } else {
                  Alert.alert("Can't open this URL");
                }
              });
          }}>{product.strYoutube}</Text>
        <View className='border border-gray-500 mx-3 my-3 rounded-md p-2' style={{ borderWidth: 1, borderColor: '#6B7280', borderRadius: 20 }}>
          <Text className='font-bold text-md text-green-950'>Prepare Instructions:</Text>
          <Text className='text-gray-500 text-md'>{product.strInstructions}</Text>
        </View>

      </View>
    </ScrollView>
  )
}