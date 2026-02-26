const create_connection =require('./db');
const express = require('express');
const cors = require('cors')
const app = express();
app.use(express.json())
app.use(cors());

app.post('/api/login', async(req,res)=>{
    const{username, password}=req.body;
    const [row] = await create_connection.query('SELECT * FROM users WHERE username=? AND  password_hash=?',[username, password]);
   if(row.length === 0 ){
     res.status(401).json({name:"wrong username or password"})
   }else{
     const user = row[0]
     res.status(200).json({username:user.username})
   }
});

app.post('/api/expenditure', async(req, res) => {
     const{expenditure, cost, usedFor} = req.body;
     const [insertExpenditure]= await create_connection.query('INSERT INTO expenditure (amount, category, description) VALUES(?, ?, ?)', [cost, expenditure, usedFor])
     const [row]=await create_connection.query('SELECT * FROM expenditure')
     res.status(200).json(row);
     return insertExpenditure;
});

app.post('/api/madeni', async(req, res) => {
     const{jina, tarehe, maelezo, idadi, tshs, jumla} = req.body;
     if((jina||tarehe||maelezo||idadi||tshs||jumla)!=0){
      const insertMadeni = await create_connection.query('INSERT INTO madeni (jina, tarehe, maelezo, tshs, idadi, jumla) VALUES (?, ?, ?, ?, ?, ?)',[jina, tarehe, maelezo, tshs, idadi, jumla])
      const[deni_row] = await create_connection.quiery('SELECT * FROM madeni WHERE jina=?',[jina])
     res.status(200).json(deni_row)
     console.log(deni_row)
     return insertMadeni;
     }else{
      console.log("Insertion Failed")
     }
});

app.post('/api/list', async(req, res)=>{
  const [row]=await create_connection.query('SELECT * FROM madeni');
  res.status(200).json(row)
  return row;
})

app.post('/api/list/list_total', async(req, res)=>{
  const{jina}=req.body;
  const[totalresult]=await create_connection.query('SELECT sum(jumla) AS total FROM madeni WHERE jina=?',[jina])
  res.status(200).json({totalresult})
})

app.post('/api/list/list_total/lipa', async(req,res)=>{
  const {input, id}=req.body;
  const[updateDeni]=await create_connection.query(`UPDATE madeni SET jumla=jumla-? WHERE id=?`,[input,id])
  res.status(200).json(updateDeni)
  console.log(input)
})

app.listen(8080,'localhost')
