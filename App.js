import { ScrollView, StatusBar, Switch, Text, TouchableOpacity, View } from 'react-native';
import './global.css';
import { SafeAreaView } from 'react-native-safe-area-context';
import Login from './screens/Login/Login';
import Products from 'screens/Products/Products';
import Home from 'screens/Home/Home';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Profile from 'screens/Profile';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import ProductDetails from 'screens/ProductDetails';
import Cart from 'screens/Cart';
import { theme, ThemeProvider } from 'Context/ThemeContext';
import { useContext } from 'react';
import Feather from '@expo/vector-icons/Feather';


const Stack = createNativeStackNavigator();
const Bottom = createBottomTabNavigator();

function BottomTabs() {
  const { isDark } = useContext(theme) // ✅ Now inside provider
  const bg = isDark ? '#0f172a' : '#ffffff'
  return (
    <Bottom.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { height: 80, backgroundColor: bg },
        contentStyle: { backgroundColor: bg },

      }
      }>
      <Bottom.Screen name='Home' component={Home}
        options={{ tabBarShowLabel: false, tabBarIcon: ({ color, size }) => <AntDesign name="home" size={24} color="#FF7F11" /> }} />
      <Bottom.Screen name='Products' component={Products}
        options={{ tabBarShowLabel: false, tabBarIcon: ({ color, size }) => <MaterialIcons name="view-list" size={24} color="#FF7F11" /> }} />
      <Bottom.Screen name='Profile' component={Profile}
        options={{ tabBarShowLabel: false, tabBarIcon: ({ color, size }) => <MaterialIcons name="person" size={24} color="#FF7F11" /> }} />
      <Bottom.Screen name='Cart' component={Cart}
        options={{ tabBarShowLabel: false, tabBarIcon: ({ color, size }) => <AntDesign name="shopping-cart" size={24} color="#FF7F11" /> }} />
    </Bottom.Navigator>
  )
}

function AppContent() {
  const { isDark, setIsDark } = useContext(theme) // ✅ Now inside provider
  const bg = isDark ? '#0f172a' : '#ffffff'

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: bg },

          }}
          initialRouteName='Login'>
          <Stack.Screen name='Main' component={BottomTabs} />
          <Stack.Screen name='Login' component={Login} />
          <Stack.Screen name='details' component={ProductDetails} />
        </Stack.Navigator>
      </NavigationContainer>
      <TouchableOpacity
        onPress={() => setIsDark(!isDark)}
        style={{
          position: 'absolute',
          bottom: 100,      // above the tab bar (tab bar is 80px)
          right: 16,
          backgroundColor: 'white',
          borderRadius: 50,
          padding: 10,
          zIndex: 999,
          elevation: 5,     // Android shadow
          shadowColor: '#000',  // iOS shadow
          shadowOpacity: 0.2,
          shadowRadius: 4,
        }}>
        <Feather name={isDark ? 'sun' : 'moon'} size={24} color="black" />
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default function App() {

  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>


  );
}



