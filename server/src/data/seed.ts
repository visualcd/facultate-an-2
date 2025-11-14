// Main seed script - runs all seeding operations
import { seedDemoData } from './seed-demo';

async function main() {
  console.log('🌱 Starting database seeding...\n');

  try {
    // Seed demo data (users, workouts, meals)
    await seedDemoData();

    console.log('\n✅ All seeding operations completed successfully!');
  } catch (error) {
    console.error('\n❌ Seeding failed:', error);
    process.exit(1);
  }
}

main();
