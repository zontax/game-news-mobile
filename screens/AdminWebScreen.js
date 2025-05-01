import { WebView } from 'react-native-webview';

export default function AdminWebScreen() {
    webUrl = 'https://jabocrack1.gitbook.io/shabloni-igrovogo-programmirovaniya/povedencheskie-shabloni-behavioral-patterns/obekt-tip-type-object'

    return (
        <WebView source={{ uri: webUrl }} />
    );
}
