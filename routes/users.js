const mongoose = require('mongoose');
const plm = require('passport-local-mongoose').default;

mongoose.connect('mongodb://127.0.0.1:27017/clone-pinterest');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  fullName: {
    required: true,
    type: String,
  },
  username: {
    required: true,
    type: String,
    unique: true,
  },
  password: {
    type: String,
  },
  posts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
  }],
  dp: {
    type: String,
    default: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png',
  },
});

userSchema.plugin(plm);

module.exports = mongoose.model('User', userSchema);
