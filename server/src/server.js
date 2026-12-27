const express=require('express');const cors=require('cors');const db=require('./database');
const app=express();const PORT=process.env.PORT||3000;app.use(cors());app.use(express.json());
app.get('/api/health',(_req,res)=>res.json({status:'ok',app:'MUNDO GAME'}));
// GET con filtro por query string: /api/games?q=mario
app.get('/api/games',(req,res)=>{const q=String(req.query.q||'').trim();const sql=q?'SELECT * FROM games WHERE title LIKE ? OR genre LIKE ? OR platform LIKE ? ORDER BY title':'SELECT * FROM games ORDER BY title';const term='%'+q+'%';db.all(sql,q?[term,term,term]:[],(err,rows)=>{if(err)return res.status(500).json({error:'No fue posible consultar videojuegos.'});res.json(rows);});});
app.listen(PORT,'0.0.0.0',()=>console.log('MUNDO GAME API en puerto '+PORT));