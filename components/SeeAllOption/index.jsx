import { Text, View } from "react-native";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function SeeAllOption({ type }) {
    return (
        <View className="flex-row justify-between items-center w-full">
            <Text>{type}</Text>
            <View className="flex-row items-center">
                <Text>See All</Text>
                <MaterialIcons name="keyboard-arrow-right" size={24} color="black" />
            </View>
        </View>
    )
}