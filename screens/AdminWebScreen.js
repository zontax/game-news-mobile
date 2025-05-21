import { WebView } from 'react-native-webview'

export default function AdminWebScreen() {
    webUrl = process.env.EXPO_PUBLIC_ADMIN_URL

    return (
        <WebView source={{ uri: webUrl }} />
    )
}
