import { Image, Text, View } from "react-native";
import RatingRow from "../ratingRow";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Entypo from '@expo/vector-icons/Entypo';
import { useContext } from "react";
import { theme } from "Context/ThemeContext";

export default function CardItem({ image, title, desc }) {

    const { isDark } = useContext(theme)
    const bg = isDark ? '#0f172a' : '#ffffff'
    const textColor = isDark ? '#ffffff' : '#000000'
    return (
        <View className="gap-1">
            <Image
                source={image}
                className="w-full h-48 rounded-[40px]"
                resizeMode="cover"
            />
            <Text style={{color:textColor}} className="font-semibold text-xl">{title}</Text>
            <Text style={{color:textColor}}>{desc}</Text>
            <View className="flex-row items-center gap-5">
                <RatingRow
                    text='4.7'
                    icon={<Entypo name="star-outlined" size={24} color="#FF7F11" />}
                />
                <RatingRow
                    text='Free'
                    icon={<MaterialCommunityIcons name="truck-fast-outline" size={24} color="#FF7F11" />}
                />
                <RatingRow
                    text='20 min'
                    icon={<MaterialCommunityIcons name="clock-outline" size={24} color="#FF7F11" />}
                />
            </View>
        </View>
    )
}