import { Text, View } from "react-native"

export default function CategoryItem({ icon, title }) {
    const isAll = title === 'All'

    return (
        <View className={`flex-row items-center gap-2 h-10 rounded-full px-3 shadow-sm ${isAll ? 'bg-[#FF7F11]' : 'bg-[#dadada]'}`}>
            <View className="bg-white rounded-full px-1 py-0.5 items-center justify-center">
                <Text className="text-xl">{icon}</Text>
            </View>
            <Text className={isAll ? 'text-white' : 'text-black'}>{title}</Text>
        </View>
    )
}