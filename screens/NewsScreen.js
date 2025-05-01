import React, { useEffect, useState } from 'react';
import { FlatList, ActivityIndicator, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import styled from 'styled-components/native';

export default function NewsScreen() {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const apiKey = '4f03997e0f8d4c2eaa048df5f87023ed';

    useEffect(() => {
        fetch(`https://newsapi.org/v2/everything?q=game&from=2025-04-01&sortBy=publishedAt&apiKey=${apiKey}`)
            .then(res => res.json())
            .then(data => {
                setNews(data.articles.slice(0, 20));
                setLoading(false);
            })
            .catch(err => {
                Alert.alert('Помилка', 'Не вдалося завантажити новини');
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <Centered>
                <ActivityIndicator size="large" />
            </Centered>
        );
    }

    return (
        <Container>
            <FlatList
                data={news}
                keyExtractor={(item, index) => index.toString()}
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
    );
}

const Container = styled.View`
    flex: 1;
    background-color: #fff;
    padding: 10px;
`;

const Centered = styled.View`
    flex: 1;
    justify-content: center;
    align-items: center;
`;

const NewsItem = styled.TouchableOpacity`
    flex-direction: row;
    background-color: #f0f0f0;
    padding: 10px;
    margin-bottom: 10px;
    border-radius: 8px;
`;

const NewsImage = styled.Image`
    width: 100px;
    height: 60px;
    border-radius: 4px;
    margin-right: 10px;
`;

const TextContainer = styled.View`
    flex: 1;
    justify-content: center;
`;

const NewsTitle = styled.Text`
    font-size: 16px;
    font-weight: bold;
`;

const NewsDate = styled.Text`
    font-size: 12px;
    color: #666;
    margin-top: 4px;
`;
