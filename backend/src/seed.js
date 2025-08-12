import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { MONGO_URI, BCRYPT_SALT_ROUNDS } from './config.js';
import { User } from './models/User.js';

async function seed() {
  await mongoose.connect(MONGO_URI);
  const users = [
    { name: 'Alice', email: 'suchhi', password: '69696969' },
    { name: 'Bob', email: 'div', password: '69696969!' },
  ];

  const results = [];
  for (const u of users) {
    let user = await User.findOne({ email: u.email });
    if (!user) {
      const passwordHash = await bcrypt.hash(u.password, BCRYPT_SALT_ROUNDS);
      user = await User.create({ name: u.name, email: u.email, passwordHash });
    }
    results.push({ id: user._id.toString(), email: user.email, name: user.name });
  }

  // eslint-disable-next-line no-console
  console.log('Seed complete. Users:');
  for (const r of results) {
    // eslint-disable-next-line no-console
    console.log(`- ${r.name} (${r.email}) id=${r.id}`);
  }

  await mongoose.disconnect();
}

seed().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});

