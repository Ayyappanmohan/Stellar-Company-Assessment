const bcrypt = require('bcryptjs');

const runTest = async () => {
  const storedHash = '$2a$10$ZWl4zQOL...'; // 🔁 Replace with your full hash
  const inputPassword = 'yourPasswordHere'; // 🔁 The password you're typing in login

  const isMatch = await bcrypt.compare(inputPassword, storedHash);
  console.log('Password match:', isMatch);
};

runTest();
