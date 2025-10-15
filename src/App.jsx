import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import NewProject from './pages/NewProject';
import ProjectDetails from './pages/ProjectDetails';
import Templates from './pages/Templates';
import Chat from './pages/Chat';
import Editor from './pages/Editor';
import Settings from './pages/Settings';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><Dashboard /></Layout>} />
          <Route path="/novo-projeto" element={<Layout><NewProject /></Layout>} />
          <Route path="/projeto/:id" element={<Layout><ProjectDetails /></Layout>} />
          <Route path="/templates" element={<Layout><Templates /></Layout>} />
          <Route path="/chat/:projectId" element={<Layout><Chat /></Layout>} />
          <Route path="/editor/:projectId/:documentId" element={<Editor />} />
          <Route path="/configuracoes" element={<Layout><Settings /></Layout>} />
        </Routes>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
