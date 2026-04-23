const User = require('../models/User');
const bcrypt = require('bcryptjs'); // [cite: 10]
const jwt = require('jsonwebtoken'); // [cite: 10]

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();
    res.status(201).json({ msg: "User registered" });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ msg: "Duplicate email" }); // [cite: 11]
    res.status(500).send("Server Error");
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ msg: "Invalid login" }); // [cite: 11]
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user._id, name: user.name } });
  } catch (err) { res.status(500).send("Server Error"); }
};