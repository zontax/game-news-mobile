import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import NewsScreen from './screens/NewsScreen'
import ReviewsScreen from './screens/ReviewsScreen'
import GuidesScreen from './screens/GuidesScreen'
import LoginScreen from './screens/LoginScreen'
import AdminWebScreen from './screens/AdminWebScreen'

const Tab = createBottomTabNavigator()

export default function NavigationTabs() {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Новини" component={NewsScreen} />
            <Tab.Screen name="Огляди" component={ReviewsScreen} />
            <Tab.Screen name="Гайди" component={GuidesScreen} />
            <Tab.Screen name="Вхід" component={LoginScreen} />
            <Tab.Screen name="Admin" component={AdminWebScreen} />
            <Tab.Screen name="Тест" component={ReviewsScreen} />
        </Tab.Navigator>
    )
}
