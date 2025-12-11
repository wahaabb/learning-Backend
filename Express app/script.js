import express from 'express'
const app = express()

app.use(function(req,res,next) {
    console.log("Abdul Wahab")
    next();
});

app.get('/', (req, res) => {
  res.send('Hello Worldddddddddd jeeeeeeeeeee')
});

app.get("/agent", function(req,res){
 return next(new Error('Error caused disruption'))
});

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something brok!')
})

app.listen(3000)