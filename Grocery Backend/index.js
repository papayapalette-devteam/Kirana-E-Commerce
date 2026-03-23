const express =require('express');
const cors = require('cors');
require('dotenv').config();
require('./config');
const bodyParser = require('body-parser');

const app= express();
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(cors());
app.use(bodyParser.json())

app.get('/',(req,res)=>res.send('Mr Kirana Server Is Online'));
// app.use('/api/user',require('./routes/user.route'));
app.use('/api/product',require('./Route/product'));
app.use('/api/category',require('./Route/category'));
// app.use('/api/staff', require('./routes/staff.route'));
app.use('/api/popular-product', require('./Route/popular_products'));
// app.use('/api/coupon', require('./routes/coupon.route'));


app.use('/uploads', express.static('uploads'));


app.listen(process.env.PORT,()=>{console.log(`server listing to PORT ${process.env.PORT} `);
})



