// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// 📌 BrowserRouter: Wrapper cho toàn bộ app, cung cấp khả năng routing
// 📌 Routes: Container chứa các Route
// 📌 Route: Định nghĩa 1 đường dẫn và component tương ứng

import Header from './components/common/Header';
import HomePage from './pages/HomePage';
import TodosPage from './pages/TodosPage';
import './App.css';

function App() {
  return (
    // 📌 BrowserRouter phải bao bọc toàn bộ app
    <BrowserRouter>
      <div className="app">
        {/* Header hiển thị trên mọi trang */}
        <Header />
        
        {/* 📌 Routes xác định component nào sẽ render dựa trên URL */}
        <Routes>
          {/* Route: Đường dẫn "/" -> render HomePage */}
          <Route path="/" element={<HomePage />} />
          
          {/* Route: Đường dẫn "/todos" -> render TodosPage */}
          <Route path="/todos" element={<TodosPage />} />
          
          {/* 📌 Route không khớp -> render 404 Not Found */}
          <Route path="*" element={<h1 style={{textAlign: 'center', marginTop: '50px'}}>404 - Không tìm thấy trang</h1>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
