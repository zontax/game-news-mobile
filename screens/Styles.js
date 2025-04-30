import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});

const stylesNews = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 16,
    },
    newsItem: {
        backgroundColor: '#f0f0f0',
        padding: 12,
        marginBottom: 10,
        borderRadius: 8,
    },
    newsTitle: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export { styles, stylesNews };
