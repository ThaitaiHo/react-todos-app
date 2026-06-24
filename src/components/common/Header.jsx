// src/components/common/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
// 📌 Link: Component của React Router, dùng để điều hướng không reload trang

function Header() {
  return (
    <header style={styles.header}>
      <nav style={styles.nav}>
        <Link to="/" style={styles.link}>🏠 Trang chủ</Link>
        <Link to="/todos" style={styles.link}>📋 Quản lý Todo</Link>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    background: '#2196F3',
    padding: '15px 20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  nav: {
    display: 'flex',
    gap: '20px',
    maxWidth: '800px',
    margin: '0 auto',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '18px',
    fontWeight: 'bold',
    padding: '8px 16px',
    borderRadius: '4px',
    transition: 'background 0.3s',
  }
};

// 📌 Thêm hover effect bằng CSS hoặc inline style động
// Khi dùng Link, trình duyệt KHÔNG reload, React Router xử lý điều hướng

export default Header;