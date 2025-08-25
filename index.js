import express from 'express';
import bodyParser from 'body-parser';
import multer from 'multer';
import path from 'path';
import { title } from 'process';
import pg from "pg";
import { error } from 'console';

const app = express();
const port = 3000;
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads'); // folder banake rakh lena
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // unique name
  }
});

const upload = multer({ storage: storage });

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

const db = new pg.Client({
  user: 'postgres',
  host: 'localhost',
  database: 'testdb',
  password: 'ayushlovesankita',
  port: 5432
});

await db.connect();

app.get('/', (req, res) => {
  res.render('index.ejs', { posts: posts });
});

const posts = [];

import fs from 'fs';
// ...existing code...

app.post('/post', upload.single('post-image'), async (req, res) => {
  const imageBuffer = fs.readFileSync(req.file.path); // Read image as buffer
  posts.push({
    title: req.body['post-title'],
    comment: req.body['post-comment'],
    image: '/uploads/' + req.file.filename
  });
  try {
    await db.query(
      `INSERT INTO posts (post_title, post_image, post_comment) VALUES ($1, $2, $3);`,
      [req.body['post-title'], imageBuffer, req.body['post-comment']]
    );
  } catch (error) {
    console.error(error);
  }
  res.redirect('/');
});

app.listen(port, () => {
  console.log(`Listening to port ${port}`)
})