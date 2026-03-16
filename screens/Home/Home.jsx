import { ScrollView, StatusBar, Text, TextInput, View } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Feather from '@expo/vector-icons/Feather';
import CategoryItem from "../../components/CategoryItem";
import SeeAllOption from "../../components/SeeAllOption";
import CardItem from "../../components/CardItem";
import { useContext } from "react";
import { theme } from "Context/ThemeContext";

export default function Home() {
    const { isDark } = useContext(theme)
    const bg = isDark ? '#0f172a' : '#ffffff'
    const textColor = isDark ? '#ffffff' : '#000000'

    const categoryScrollBar = [
        { icon: '🔥', title: 'All' },
        { icon: '🌭', title: 'Hot Dog' },
        { icon: '🍔', title: 'Burger' },
        { icon: '🐟', title: 'Fish' },
    ]

    return (
        <ScrollView style={{backgroundColor:bg}}>
            <StatusBar translucent={false} />
            <View className="p-4 gap-5">

                {/* Header */}
                <View className="flex-row justify-between items-center">

                    <View className="flex-row items-center gap-2">
                        <View className="bg-[#e5e5e5] rounded-full px-3 py-3 items-center justify-center">
                            <AntDesign name="align-left" size={26} color="black" />
                        </View>
                        <View>
                            <Text className="text-[#FF7F11] font-semibold">DELIVER TO</Text>
                            <View className="flex-row items-center">
                                <Text className="text-[#abaaaaff]">Halal Lab Office</Text>
                                <MaterialIcons name="arrow-drop-down" size={24} color="black" />
                            </View>
                        </View>
                    </View>

                    {/* Cart Icon */}
                    <View className="relative">
                        <View className="bg-[#15173D] rounded-full px-3 py-1 items-center justify-center">
                            <Feather name="shopping-bag" size={24} color="white" />
                        </View>
                        <View className="absolute top-0 right-0 bg-[#FF7F11] rounded-full p-1" />
                    </View>

                </View>

                {/* Greeting */}
                <View className="flex-row items-center">
                    <Text>Hey Halal, </Text>
                    <Text className="font-semibold">Good Afternoon!</Text>
                </View>

                <View className="gap-3">

                    {/* Search Bar */}
                    <View className="items-center">
                        <View className="flex-row items-center w-[350px] p-3 bg-[#eaeaea] rounded-xl">
                            <Feather name="search" size={24} color="black" />
                            <TextInput
                                placeholder="Search dishes, restaurants"
                                placeholderTextColor="grey"
                                keyboardType="default"
                                className="ml-2 flex-1"
                            />
                        </View>
                    </View>

                    {/* Categories */}
                    <SeeAllOption type='All Categories' />

                    <ScrollView horizontal={true} className="mx-3" showsHorizontalScrollIndicator={false}>
                        {categoryScrollBar.map((item) => (
                            <View key={item.icon} className="mr-3">
                                <CategoryItem icon={item.icon} title={item.title} />
                            </View>
                        ))}
                    </ScrollView>

                    {/* Restaurants */}
                    <SeeAllOption type='Open Restaurants' />

                    <CardItem
                        image={require('../../assets/foodImage1.jpg')}
                        title='Rose Garden Restaurant'
                        desc='Burger - Chiken - Riche - Wings'
                    />
                    <CardItem
                        image={require('../../assets/foodImage2.webp')}
                        title='Rose Garden Restaurant'
                        desc='Burger - Chiken - Riche - Wings'
                    />

                </View>
            </View>
        </ScrollView>
    )
}