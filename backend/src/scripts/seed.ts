import { pool } from '../config/database';
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';

const runSeeds = async (): Promise<void> => {
  try {
    console.log('🌱 Starting database seeding...');

    // First, let's create a properly hashed password for the demo user
    const demoPassword = await bcrypt.hash('password123', 10);

    // Update the demo user with the proper password hash
    await pool.query(
      `
      UPDATE users 
      SET password_hash = $1 
      WHERE email = 'john.doe@example.com'
    `,
      [demoPassword]
    );

    // Get list of seed files
    const seedsDir = path.join(__dirname, '../seeds');
    const seedFiles = fs
      .readdirSync(seedsDir)
      .filter((file) => file.endsWith('.sql'))
      .sort();

    // Execute seed files
    for (const filename of seedFiles) {
      console.log(`🌱 Executing seed: ${filename}`);

      const filePath = path.join(seedsDir, filename);
      const sql = fs.readFileSync(filePath, 'utf8');

      // Replace the placeholder password hash with the real one
      const sqlWithRealHash = sql.replace(
        '$2a$10$example.hash.for.password123',
        demoPassword
      );

      // Execute seed
      await pool.query(sqlWithRealHash);

      console.log(`✅ Seed ${filename} completed`);
    }

    console.log('🎉 Database seeding completed successfully!');
    console.log('Demo user credentials:');
    console.log('  Email: john.doe@example.com');
    console.log('  Password: password123');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
};

// Run seeds if this script is executed directly
if (require.main === module) {
  runSeeds();
}

export { runSeeds };
