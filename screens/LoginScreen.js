import { View, Text } from 'react-native';
import styles from './Styles';

export default function LoginScreen() {
    return (
        <View style={styles.container}>
            <Text>Увійти</Text>
            <Text>Зареєстуватися</Text>
        </View>
    );
}
