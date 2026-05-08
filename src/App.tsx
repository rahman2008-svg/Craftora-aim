import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Shell } from './components/layout/Shell';
import { Dashboard } from './components/dashboard/Dashboard';
import { Generator } from './components/generator/Generator';
import { EditorWorkspace } from './components/editor/Editor';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#050505] text-white">
        <Routes>
          <Route element={<Shell />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/generator" element={<Generator />} />
            <Route path="/editor/:id" element={<EditorWorkspace />} />
          </Route>
        </Routes>
        <Toaster position="bottom-right" toastOptions={{
          style: {
            background: '#151515',
            color: '#fff',
            border: '1px solid #333',
          },
        }} />
      </div>
    </BrowserRouter>
  );
}

export default App;
