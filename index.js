const express = require('express');
const bodyParser = require('body-parser');
const env = require('dotenv');
const mongoose = require('mongoose');

//local module
const MovieRoutes=require('./routes/movie.routes');
const TheatreRoutes=require('./routes/theatre.routes');
const authRouters =require('./routes/auth.routes');
const userRouters =require('./routes/user.routes');
const bookingRoutes=require('./routes/booking.routes');
const showRoutes=require('./routes/show.routes');
const paymentRoutes=require('./routes/payment.routes');
env.config();
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

mongoose.set('debug',true);

MovieRoutes(app);
TheatreRoutes(app);
authRouters(app);
userRouters(app);
bookingRoutes(app);
showRoutes(app);
paymentRoutes(app);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  mongoose.connect(process.env.DB_URL).then(()=>{console.log("Successfully connected to mongoose");
  }).catch((err)=>{
    console.error("Error connecting to mongoose:", err);
  });
  
});