import { theme } from "Context/ThemeContext"
import { useContext } from "react"
import { Text, View } from "react-native"

export default function RatingRow({ icon, text }) {

     const { isDark } = useContext(theme)
        const bg = isDark ? '#0f172a' : '#ffffff'
        const textColor = isDark ? '#ffffff' : '#000000'
    return (
        <View className="flex-row items-center gap-1">
            {icon}
            <Text style={{color:textColor}} className="font-semibold">{text}</Text>
        </View>
    )
}