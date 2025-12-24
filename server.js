const express = require('express');
const app = express();
app.use(express.json());
const productRoutes=require('./routes/productRoutes')


app.use('/product',productRoutes)
const port=3004;

app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}`);
})