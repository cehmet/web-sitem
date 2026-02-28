import { Routes, Route, Navigate } from 'react-router-dom'
import { PostsProvider } from './context/PostsContext'
import { AuthProvider } from './context/AuthContext'
import Layout from './components/Layout'
import AdminLayout from './components/AdminLayout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Post from './pages/Post'
import About from './pages/About'
import Projects from './pages/Projects'
import Trainings from './pages/Trainings'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminPostEdit from './pages/admin/AdminPostEdit'
import AdminLogin from './pages/admin/AdminLogin'

function App() {
  return (
    <AuthProvider>
      <PostsProvider>
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/post/:slug" element={<Layout><Post /></Layout>} />
          <Route path="/projelerim" element={<Layout><Projects /></Layout>} />
          <Route path="/egitimlerim" element={<Layout><Trainings /></Layout>} />
          <Route path="/hakkimda" element={<Layout><About /></Layout>} />
          <Route path="/admin">
            <Route path="giris" element={<AdminLogin />} />
            <Route element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
              <Route index element={<AdminDashboard />} />
              <Route path="yazi/yeni" element={<AdminPostEdit />} />
              <Route path="yazi/:id" element={<AdminPostEdit />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PostsProvider>
    </AuthProvider>
  )
}

export default App
