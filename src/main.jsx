import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { metadata } from './App.jsx';
import './index.css';

const path = location.pathname === '/404.html' ? '/404' : location.pathname.replace(/\/+$/, '') || '/';
const root = document.getElementById('root');
const content = <App path={path} search={location.search}/>;
if (root.hasChildNodes() && !location.search) {
  hydrateRoot(root, content);
} else {
  root.replaceChildren();
  createRoot(root).render(content);
}
if (!document.querySelector('link[rel="canonical"]')) {
  document.title = metadata(path).title;
}
