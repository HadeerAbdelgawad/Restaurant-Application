import { View, Text, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import * as ImagePicker from "expo-image-picker"
import React, { useState } from 'react'

export default function Profile({ navigation }) {
  const [img, setImg] = useState('')
  async function changeProfile() {
    //open profile
    var gallery = await ImagePicker.launchImageLibraryAsync()
    setImg(gallery.assets[0].uri)
  }
  return (
    <ScrollView className="flex-1 p-4 gap-5">
      <View className='flex flex-row items-center justify-start gap-3'>

        <View className="bg-[#e5e5e5] rounded-full px-3 py-3 items-center justify-center">
          <TouchableOpacity onPress={() => navigation.pop()}>
            <MaterialIcons name="arrow-back-ios" size={20} color="black" />
          </TouchableOpacity>
        </View>

        <Text>Edit Profile</Text>
      </View>
      <View className='justify-center items-center '>
        <View className='relative w-32 h-32 rounded-full '>
          {img ?
            <Image source={{ uri: img }} className='rounded-full w-32 h-32' />
            : <View className='bg-gray-200 rounded-full p-6 justify-center items-center'>
              <MaterialIcons name="person" size={50} color="gray" />
            </View>
          }
          <TouchableOpacity onPress={changeProfile} className='absolute bottom-2 right-2 justify-center items-center bg-orange-500 rounded-full p-1'>
            <MaterialIcons name="edit" size={20} color="white" />
          </TouchableOpacity>
        </View>

        <View className="mb-8">
          <Text className="text-gray-500 font-semibold pb-1">Full Name</Text>
          <TextInput
            className="w-[350px] p-5 bg-[#dfdfdf] rounded-xl"
            placeholder="John"
            placeholderTextColor="grey"
          />
        </View>

        <View className="mb-8">
          <Text className="text-gray-500 font-semibold pb-1">Full Name</Text>
          <TextInput
            className="w-[350px] p-5 bg-[#dfdfdf] rounded-xl"
            placeholder="John"
            placeholderTextColor="grey"
          />
        </View>
      </View>


    </ScrollView>
  )
}