import React, { useState, useRef, useCallback } from 'react'
import { ScrollView, RefreshControl } from 'react-native'
import { WebView } from 'react-native-webview'

export default function AdminWebScreen() {
    const [refreshing, setRefreshing] = useState(false)
    const [canRefresh, setCanRefresh] = useState(true)
    const webviewRef = useRef(null)

    const onRefresh = useCallback(() => {
        if (!canRefresh) return
        setRefreshing(true)
        webviewRef.current?.reload()
        setTimeout(() => setRefreshing(false), 1000)
    }, [canRefresh])

    const injectedJS = `
        document.addEventListener('scroll', function() {
            if (window.scrollY === 0) {
                window.ReactNativeWebView.postMessage('TOP')
            } else {
                window.ReactNativeWebView.postMessage('NOT_TOP')
            }
        });
        true;`

    const handleMessage = (event) => {
        const msg = event.nativeEvent.data
        setCanRefresh(msg === 'TOP')
    }

    return (
        <ScrollView
            contentContainerStyle={{ flex: 1 }}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    enabled={canRefresh}
                />
            }
        >
            <WebView
                ref={webviewRef}
                source={{ uri: process.env.EXPO_PUBLIC_ADMIN_URL }}
                injectedJavaScript={injectedJS}
                onMessage={handleMessage}
                style={{ flex: 1 }}
                javaScriptEnabled={true}
                originWhitelist={['*']}
            />
        </ScrollView>
    )
}
