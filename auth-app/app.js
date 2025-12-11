const express = require('express');
const path = require('path');
const app = express();
const userModel = require('./model/user');
const cookie = require('cookie-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', function (req, res) {
    res.render('index')
});
app.get('/login', function (req, res) {
    res.render('login')
});

app.post('/login', async function (req, res) {
    let user = await userModel.findOne({ email: req.body.email })
    if (!user) res.send('something went wrong')
    bcrypt.compare(req.body.password, user.password, function (err, result) {
        if (result) res.send("yes you can login");
        else res.send("something went wrong")
    })
});

app.post('/create', function (req, res) {
    let { username, password, age, email } = req.body;
    bcrypt.genSalt(10, function (err, salt) {
        bcrypt.hash(password, salt, async function (err, hash) {
            let userCreated = await userModel.create({
                username,
                password: hash,
                age,
                email
            })
            let token = jwt.sign({ email }, 'secret')
            res.cookie("token", token)
            res.send(userCreated);
        })
    })


});

app.listen(3000)