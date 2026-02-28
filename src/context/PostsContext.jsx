import { createContext, useContext, useState, useEffect } from 'react'
import { posts as initialPosts } from '../data/posts'

const STORAGE_KEY = 'devblog-posts'

const PostsContext = createContext(null)

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        return JSON.parse(stored)
      }
    } catch (e) {
      console.warn('localStorage parse error:', e)
    }
    return initialPosts
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
  }, [posts])

  const addPost = (post) => {
    const id = Math.max(0, ...posts.map((p) => p.id)) + 1
    setPosts([...posts, { ...post, id }])
    return id
  }

  const updatePost = (id, updates) => {
    setPosts(
      posts.map((p) => (p.id === id ? { ...p, ...updates } : p))
    )
  }

  const deletePost = (id) => {
    setPosts(posts.filter((p) => p.id !== id))
  }

  const getPostBySlug = (slug) => posts.find((p) => p.slug === slug)
  const getPostById = (id) => posts.find((p) => p.id === id)

  return (
    <PostsContext.Provider
      value={{
        posts,
        addPost,
        updatePost,
        deletePost,
        getPostBySlug,
        getPostById,
      }}
    >
      {children}
    </PostsContext.Provider>
  )
}

export function usePosts() {
  const ctx = useContext(PostsContext)
  if (!ctx) throw new Error('usePosts must be used within PostsProvider')
  return ctx
}
