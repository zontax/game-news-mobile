import React, { useEffect, useState } from 'react'
import { FlatList, ActivityIndicator, Alert } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import styled from 'styled-components/native'
import { useNavigation } from '@react-navigation/native'

export default function NewsScreen() {
    const [news, setNews] = useState([])
    const [isLoading, setLoading] = useState(true)
    const navigation = useNavigation()
    const apiKey = process.env.EXPO_PUBLIC_API_KEY
    const apiUrl = process.env.EXPO_PUBLIC_TEST_API_URL
    const count = 20

    const loadNews = async () => {
        try {
            setLoading(true)
            const response = await fetch(
                `${apiUrl}/v2/everything?q=game&from=2025-04-21&sortBy=publishedAt&apiKey=${apiKey}`);
            const data = await response.json()
            setNews(data.articles.slice(0, count))
        } catch (error) {
            Alert.alert('Помилка', 'Не вдалося завантажити новини')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadNews()
    }, [])

    if (isLoading) {
        return (
            <Centered>
                <ActivityIndicator size="large" />
            </Centered>
        )
    }

    return (
        <Container>
            <FlatList
                data={news}
                keyExtractor={(item, index) => index.toString()}
                onRefresh={loadNews}
                refreshing={isLoading}
                renderItem={({ item }) => (
                    <NewsItem onPress={() => navigation.navigate('Новина', { url: item.url })}>
                        <NewsImage source={{ uri: item.urlToImage }} />
                        <TextContainer>
                            <NewsTitle>{item.title}</NewsTitle>
                            <NewsDate>{new Date(item.publishedAt).toLocaleDateString()}</NewsDate>
                        </TextContainer>
                    </NewsItem>
                )}
            />
            <StatusBar style="auto" />
        </Container>
    )
}

const Container = styled.View`
    flex: 1;
    background-color: #fff;
    padding: 10px;
`

const Centered = styled.View`
    flex: 1;
    justify-content: center;
    align-items: center;
`

const NewsItem = styled.TouchableOpacity`
    flex-direction: row;
    background-color: #f0f0f0;
    padding: 10px;
    margin-bottom: 10px;
    border-radius: 8px;
`

const NewsImage = styled.Image`
    width: 100px;
    height: 60px;
    border-radius: 4px;
    margin-right: 10px;
`

const TextContainer = styled.View`
    flex: 1;
    justify-content: center;
`

const NewsTitle = styled.Text`
    font-size: 16px;
    font-weight: bold;
`

const NewsDate = styled.Text`
    font-size: 12px;
    color: #666;
    margin-top: 4px;
`
