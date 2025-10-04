import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { io } from 'socket.io-client';

export default function Dashboard(){
  const [recipes,setRecipes] = useState([]);
  useEffect(()=>{
    const fetch = async ()=>{ try{ const res = await api.get('/recipes'); setRecipes(res.data || []); }catch(e){} };
    fetch();
    const socket = io(import.meta.env.VITE_API_URL || 'http://localhost:4000');
    socket.on('recipe:created', r => setRecipes(prev => [r, ...prev]));
    socket.on('recipe:updated', r => setRecipes(prev => prev.map(x => x._id===r._id? r : x)));
    return ()=> socket.disconnect();
  },[]);
  return (
    <div style={{padding:20}}>
      <h2>Recipes</h2>
      <div>
        {recipes.map(r => <div key={r._id} style={{border:'1px solid #ddd',padding:8,marginBottom:8}}>
          <h4>{r.title}</h4>
          <p>{r.description}</p>
        </div>)}
      </div>
    </div>
  );
}
