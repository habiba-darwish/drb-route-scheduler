const express = require('express');
const cors = require('cors');
const morgan = require('morgan');


const routeRoutes = require('./routes/route.routes');
const driverRoutes = require('./routes/driver.routes');
const schedulerRoutes = require('./routes/scheduler.routes');



const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());



app.use('/route', routeRoutes); 
app.use('/driver', driverRoutes);
app.use('/schedule', schedulerRoutes);

app.get('/', (req, res) => {
  res.send('Route Scheduler API is running');
});

module.exports = app;  
