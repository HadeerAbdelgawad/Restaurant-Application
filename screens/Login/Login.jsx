import {
  ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View
} from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import Checkbox from "expo-checkbox";
import EvilIcons from '@expo/vector-icons/EvilIcons';

export default function Login({navigation}) {
  console.log(navigation);
  
  return (
    <ScrollView className="bg-[#15173D]">
      <StatusBar />

      {/* Header */}
      <View className="items-center">
        <Text className="text-white text-xl font-semibold pt-16">Log In</Text>
        <Text className="text-[#cacbcb] font-semibold h-36">
          Please sign in to your existing account
        </Text>
      </View>

      {/* Form */}
      <View className="w-full items-center gap-4 py-20 bg-white rounded-tl-3xl rounded-tr-3xl">

        {/* Email */}
        <View className="mb-8">
          <Text className="text-gray-500 font-semibold pb-1">EMAIL</Text>
          <TextInput
            className="w-[350px] p-5 bg-[#EBF4F6] rounded-xl"
            placeholder="example@gmail.com"
            placeholderTextColor="grey"
            keyboardType="email-address"
          />
        </View>

        {/* Password */}
        <View className="mb-8">
          <Text className="text-gray-500 font-semibold pb-1">Password</Text>
          <View className="w-[350px] p-3 bg-[#EBF4F6] rounded-xl flex-row justify-between items-center">
            <TextInput
              placeholder="••••••••"
              placeholderTextColor="grey"
              secureTextEntry={true}
            />
            <AntDesign name="eye" size={24} color="grey" />
          </View>
        </View>

        {/* Remember Me & Forgot Password */}
        <View className="w-full flex-row justify-between items-center mb-8 px-8">
          <View className="flex-row gap-2 items-center">
            <Checkbox value={false} />
            <Text>Remember Me</Text>
          </View>
          <Text className="text-[#FF7F11] font-semibold">Forget Password</Text>
        </View>

        {/* Login Button */}
        <TouchableOpacity className="w-[350px] bg-[#FF7F11] items-center p-4 rounded-2xl mb-8"
        onPress={()=>navigation.navigate('Main')}>
          <Text className="text-white font-semibold">LOG IN</Text>
        </TouchableOpacity>

        {/* Sign Up */}
        <View className="flex-row items-center justify-center gap-1">
          <Text className="text-[#cacbcb]">Don't Have an account?</Text>
          <Text className="text-[#FF7F11] font-semibold">SIGN UP</Text>
        </View>

        {/* Or divider */}
        <Text className="text-center text-[#cacbcb] my-2">Or</Text>

        {/* Social Icons */}
        <View className="flex-row items-center justify-center gap-4">
          <View className="bg-[#0866FF] rounded-full p-3">
            <EvilIcons name="sc-facebook" size={25} color="white" />
          </View>
          <View className="bg-[#179CF0] rounded-full p-3">
            <AntDesign name="twitter" size={24} color="white" />
          </View>
          <View className="bg-black rounded-full p-3">
            <AntDesign name="apple" size={24} color="white" />
          </View>
        </View>

      </View>
    </ScrollView>
  );
}