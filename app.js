const express = require('express')
const app = express()
const port = 3000

const userModel = require('./models/user');
const Path = require('path');

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(Path.join(__dirname, 'public')));


app.get('/', (req, res) => res.render('index'))

app.get('/read', async (req, res) => {
    let users = await userModel.find();
    res.render('read', { users });
})

app.post('/create', async (req, res) => {
    let { name, email, image } = req.body;
    let createdUser = await userModel.create({
        name,
        email,
        image
    });
    res.redirect('/read');
})

app.get('/delete/:id', async (req, res) => {
    let userId = req.params.id;
    await userModel.findByIdAndDelete(userId);
    res.redirect('/read');
})

app.get('/edit/:id', async (req, res) => {
    let user = req.params.id;
    user = await userModel.findOne({_id: user});
    res.render('edit', { user });
})

app.post('/update/:id', async (req, res) => {
    let { name, email, image } = req.body;
    let user = await userModel.findOneAndUpdate({_id: req.params.id}, {
        name,
        email,
        image
    },
    { new: true });
    res.redirect('/read');
})


app.listen(port, () => console.log(`Example app listening on port ${port}!`))