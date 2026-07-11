import React from 'react';
import Header from './components/Header'; // <-- 1. Importamos tu Header
import Hero from "./components/hero/hero"
export default function App() {
  return (
    <div>
      <Header /> 
      <Hero />
    
    </div>
  );
}