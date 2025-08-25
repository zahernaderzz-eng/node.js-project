const http = require('http');
const express = require('express');
const path = require('path');





const adminData = require('./Routes/admin');
const shopRoutes = require('./Routes/shop');





const app = express();

app.set('view engine', 'ejs');   // هنا بتحدد نوع الـ engine
app.set('views', 'views');       // هنا بتقوله مكان الفولدر اللي فيه الـ templates
app.use(express.static(path.join(__dirname, 'public')));
app.use('/admin', adminData.Routes)
app.use(shopRoutes)


app.use((req, res, next) => {
  res.status(404).render('404', { pageTitle: 'page not found' })
})












const server = http.createServer(app)

//asdasdas
server.listen(3002);

