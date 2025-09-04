import React, { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, ScrollView, Text, Image, View } from 'react-native'
import styled from 'styled-components/native'
import { WebView } from 'react-native-webview'

export default function ArticleScreen({ route }) {
    const { postId } = route.params
    const [post, setPost] = useState(null)
    const [isLoading, setLoading] = useState(true)
    const apiUrl = process.env.EXPO_PUBLIC_API_URL

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true)
                const response = await fetch(`${apiUrl}api/posts/${postId}/`)
                const data = await response.json()
                setPost(data)
            } catch (error) {
                Alert.alert('Помилка', 'Не вдалося завантажити пост')
            } finally {
                setLoading(false)
            }
        }

        fetchPost()
    }, [postId])

    if (isLoading) {
        return (
            <Centered>
                <ActivityIndicator size="large" />
            </Centered>
        )
    }

    if (!post) {
        return (
            <Centered>
                <Text>Пост не знайдено.</Text>
            </Centered>
        )
    }

    const htmlContent = `
        <html>
        <head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                body { font-family: sans-serif; margin: 10px; }
                img { max-width: 100%; height: auto; }
            </style>
        </head>
        <body>
            ${post.content}
        </body>
        </html>
    `

    const Comment = ({ comment }) => (
        <CommentItem>
            <CommentHeader>
                <CommentUser>{comment.user}</CommentUser>
                <CommentDate>{new Date(comment.created_date).toLocaleDateString()}</CommentDate>
            </CommentHeader>
            <CommentText>{comment.text}</CommentText>
            {comment.childrens && comment.childrens.length > 0 && (
                <CommentChildren>
                    {comment.childrens.map(child => (
                        <Comment key={child.id} comment={child} />
                    ))}
                </CommentChildren>
            )}
        </CommentItem>
    )

    return (
        <ScrollViewContainer>
            <PostImage source={{ uri: `${apiUrl}${post.image}` }} />
            <PostTitle>{post.title}</PostTitle>
            <WebView
                originWhitelist={['*']}
                source={{ html: htmlContent }}
                style={{ height: 500 }} // Adjust height as needed, or use auto-height solution
                scrollEnabled={false} // Disable WebView's scroll to allow ScrollViewContainer to scroll
            />

            <CommentsSection>
                <CommentsTitle>Коментарі</CommentsTitle>
                {post.comments && post.comments.length > 0 ? (
                    post.comments.map(comment => (
                        <Comment key={comment.id} comment={comment} />
                    ))
                ) : (
                    <Text>Коментарів поки що немає.</Text>
                )}
            </CommentsSection>

            {/* Comment form will go here */}
        </ScrollViewContainer>
    )
}

const ScrollViewContainer = styled.ScrollView`
    flex: 1;
    background-color: #fff;
    padding: 10px;
`

const Centered = styled.View`
    flex: 1;
    justify-content: center;
    align-items: center;
`

const PostImage = styled.Image`
    width: 100%;
    height: 200px;
    resize-mode: cover;
    margin-bottom: 10px;
`

const PostTitle = styled.Text`
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 10px;
`

const PostContent = styled.Text`
    font-size: 16px;
    line-height: 24px;
`

const CommentsSection = styled.View`
    margin-top: 20px;
    padding-top: 10px;
    border-top-width: 1px;
    border-top-color: #eee;
`

const CommentsTitle = styled.Text`
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 10px;
`

const CommentItem = styled.View`
    background-color: #f9f9f9;
    padding: 10px;
    border-radius: 8px;
    margin-bottom: 10px;
`

const CommentHeader = styled.View`
    flex-direction: row;
    justify-content: space-between;
    margin-bottom: 5px;
`

const CommentUser = styled.Text`
    font-weight: bold;
    color: #333;
`

const CommentDate = styled.Text`
    font-size: 12px;
    color: #666;
`

const CommentText = styled.Text`
    font-size: 14px;
    color: #555;
`

const CommentChildren = styled.View`
    margin-left: 15px;
    margin-top: 10px;
    border-left-width: 1px;
    border-left-color: #ddd;
    padding-left: 10px;
`