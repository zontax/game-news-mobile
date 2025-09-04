import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import NewsScreen from './screens/NewsScreen'
import ReviewsScreen from './screens/ReviewsScreen'
import GuidesScreen from './screens/GuidesScreen'
import LoginScreen from './screens/LoginScreen'
import AdminWebScreen from './screens/AdminWebScreen'
import ArticleScreen from './screens/ArticleScreen' // Import ArticleScreen

const Tab = createBottomTabNavigator()
const NewsStack = createNativeStackNavigator() // Create a Stack Navigator

function NewsStackScreen() {
    return (
        <NewsStack.Navigator>
            <NewsStack.Screen name="NewsList" component={NewsScreen} options={{ headerShown: false }} />
            <NewsStack.Screen name="Новина" component={ArticleScreen} />
        </NewsStack.Navigator>
    )
}

export default function NavigationTabs() {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Новини" component={NewsStackScreen} />
            <Tab.Screen name="Огляди" component={ReviewsScreen} />
            <Tab.Screen name="Гайди" component={GuidesScreen} />
            <Tab.Screen name="Вхід" component={LoginScreen} />
            <Tab.Screen name="Admin" component={AdminWebScreen} />
            <Tab.Screen name="Тест" component={ReviewsScreen} />
        </Tab.Navigator>
    )
}