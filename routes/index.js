var express = require('express');
var router = express.Router();
const userModel = require('./users');
const postModel = require('./posts');
const passport = require('passport');
const upload = require('./multer');
const localStrategy = require('passport-local');

passport.use(new localStrategy(userModel.authenticate()));

/* GET home / register page. */
router.get('/', function(req, res, next) {
  res.render('index');
});

/* GET login page. */
router.get('/login', function(req, res, next) {
  res.render('login', { error: req.flash('error') });
});

/* GET feed page. */
router.get('/feed', function(req, res, next) {
  res.render('feed');
});

/* POST upload a new post image + caption. */
router.post('/upload', isLoggedIn, upload.single('file'), async function(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).send('No files were given.');
    }

    const user = await userModel.findOne({ username: req.session.passport.user });
    const post = await postModel.create({
      image: req.file.filename,
      imageText: req.body.filecaption,
      user: user._id,
    });

    user.posts.push(post._id);
    await user.save();

    res.redirect('/profile');
  } catch (err) {
    next(err);
  }
});

/* GET profile page (protected). */
router.get('/profile', isLoggedIn, async function(req, res, next) {
  try {
    const user = await userModel
      .findOne({ username: req.session.passport.user })
      .populate('posts');
    res.render('profile', { user });
  } catch (err) {
    next(err);
  }
});

/* POST register new user. */
router.post('/register', function(req, res, next) {
  const { username, email, fullName } = req.body;
  const userData = new userModel({ username, email, fullName });

  userModel.register(userData, req.body.password)
    .then(function() {
      passport.authenticate('local')(req, res, function() {
        res.redirect('/profile');
      });
    })
    .catch(function(err) {
      next(err);
    });
});

/* POST login existing user. */
router.post('/login', passport.authenticate('local', {
  successRedirect: '/profile',
  failureRedirect: '/login',
  failureFlash: true,
}));

/* GET logout user. */
router.get('/logout', function(req, res, next) {
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/');
  });
});

function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect('/login');
}

module.exports = router;
