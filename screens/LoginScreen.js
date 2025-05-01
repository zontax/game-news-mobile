import React from 'react';
import styled from 'styled-components/native';
import { Alert, StatusBar } from 'react-native';
import axios from 'axios';

export default function LoginScreen() {
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');

    const handleLogin = async () => {
        try {
            const response = await axios.post('https://your-django-domain.com/api/token/', {
                username,
                password,
            });

            const { access, refresh } = response.data;
            Alert.alert('Успішний вхід', `Access Token:\n${access.slice(0, 20)}...`);
            // TODO: AsyncStorage
        } catch (error) {
            Alert.alert('Помилка входу', error.response?.data?.detail || 'Щось пішло не так');
        }
    };

    return (
        <Container>
            <Title>Вхід</Title>

            <StyledInput
                placeholder="Імʼя користувача"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
            />

            <StyledInput
                placeholder="Пароль"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <LoginButton onPress={handleLogin}>
                <ButtonText>Увійти</ButtonText>
            </LoginButton>

            <StatusBar style="auto" />
        </Container>
    );
}

const Container = styled.View`
    flex: 1;
    justify-content: center;
    padding: 20px;
    background-color: #fff;
`;

const Title = styled.Text`
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 24px;
    text-align: center;
`;

const StyledInput = styled.TextInput`
    border: 1px solid #ccc;
    padding: 12px;
    border-radius: 8px;
    margin-bottom: 16px;
`;

const LoginButton = styled.TouchableOpacity`
    background-color: #007bff;
    padding: 14px;
    border-radius: 8px;
    align-items: center;
`;

const ButtonText = styled.Text`
    color: white;
    font-size: 16px;
    font-weight: bold;
`;
