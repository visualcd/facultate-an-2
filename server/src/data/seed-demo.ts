// Seed script for demo data (users, workouts, meals)
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

interface DemoUser {
  email: string;
  password: string;
  profile: {
    height: number;
    currentWeight: number;
    targetWeight: number;
    age: number;
    gender: string;
    activityLevel: string;
  };
}

const demoUsers: DemoUser[] = [
  {
    email: 'demo@example.com',
    password: 'Demo123!',
    profile: {
      height: 175,
      currentWeight: 80,
      targetWeight: 75,
      age: 30,
      gender: 'male',
      activityLevel: 'moderate'
    }
  },
  {
    email: 'ana.popescu@example.com',
    password: 'Ana123!',
    profile: {
      height: 165,
      currentWeight: 65,
      targetWeight: 60,
      age: 28,
      gender: 'female',
      activityLevel: 'active'
    }
  }
];

const demoWorkouts = [
  {
    exerciseName: 'Push-ups',
    sets: 3,
    reps: 15,
    weight: null,
    duration: 10,
    notes: 'Forma bună, fără dureri'
  },
  {
    exerciseName: 'Squats',
    sets: 4,
    reps: 12,
    weight: 60,
    duration: 15,
    notes: 'Adăugat greutate'
  },
  {
    exerciseName: 'Bench Press',
    sets: 4,
    reps: 10,
    weight: 70,
    duration: 20,
    notes: 'Record personal!'
  },
  {
    exerciseName: 'Deadlift',
    sets: 3,
    reps: 8,
    weight: 100,
    duration: 15,
    notes: 'Concentrare pe formă'
  },
  {
    exerciseName: 'Running',
    sets: 1,
    reps: 1,
    weight: null,
    duration: 30,
    notes: '5km în 30 minute'
  },
  {
    exerciseName: 'Pull-ups',
    sets: 3,
    reps: 10,
    weight: null,
    duration: 10,
    notes: 'Progres constant'
  },
  {
    exerciseName: 'Plank',
    sets: 3,
    reps: 1,
    weight: null,
    duration: 5,
    notes: '60 secunde per set'
  }
];

const demoMeals = [
  {
    name: 'Omletă cu legume',
    mealType: 'breakfast',
    calories: 320,
    protein: 22,
    carbs: 12,
    fats: 20,
    notes: 'Mic dejun sănătos'
  },
  {
    name: 'Piept de pui cu orez',
    mealType: 'lunch',
    calories: 520,
    protein: 45,
    carbs: 55,
    fats: 12,
    notes: 'Prânz post-antrenament'
  },
  {
    name: 'Salată cu ton',
    mealType: 'dinner',
    calories: 380,
    protein: 35,
    carbs: 25,
    fats: 15,
    notes: 'Cină ușoară'
  },
  {
    name: 'Iaurt grecesc cu fructe',
    mealType: 'snack',
    calories: 180,
    protein: 15,
    carbs: 22,
    fats: 4,
    notes: 'Snack după-amiază'
  },
  {
    name: 'Smoothie proteic',
    mealType: 'breakfast',
    calories: 380,
    protein: 30,
    carbs: 35,
    fats: 12,
    notes: 'Mic dejun rapid'
  },
  {
    name: 'Somon cu cartofi dulci',
    mealType: 'lunch',
    calories: 550,
    protein: 42,
    carbs: 48,
    fats: 20,
    notes: 'Bogat în omega-3'
  }
];

async function seedDemoData() {
  console.log('🌱 Starting demo data seeding...');

  try {
    // Create demo users with profiles
    for (let i = 0; i < demoUsers.length; i++) {
      const demoUser = demoUsers[i];
      console.log(`Creating user: ${demoUser.email}`);
      
      const hashedPassword = await bcrypt.hash(demoUser.password, 10);
      
      const user = await prisma.user.create({
        data: {
          email: demoUser.email,
          password: hashedPassword,
          profile: {
            create: demoUser.profile
          }
        },
        include: {
          profile: true
        }
      });

      console.log(`✓ Created user: ${user.email} (ID: ${user.id})`);

      // Create workouts for the past 14 days
      console.log(`Creating workouts for ${user.email}...`);
      const workoutPromises = [];
      
      for (let i = 0; i < 14; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        
        // Add 1-2 workouts per day (randomly)
        const workoutsPerDay = Math.random() > 0.3 ? (Math.random() > 0.5 ? 2 : 1) : 0;
        
        for (let j = 0; j < workoutsPerDay; j++) {
          const workout = demoWorkouts[Math.floor(Math.random() * demoWorkouts.length)];
          workoutPromises.push(
            prisma.workout.create({
              data: {
                userId: user.id,
                date: date,
                ...workout
              }
            })
          );
        }
      }
      
      await Promise.all(workoutPromises);
      console.log(`✓ Created ${workoutPromises.length} workouts`);

      // Create meals for the past 14 days
      console.log(`Creating meals for ${user.email}...`);
      const mealPromises = [];
      
      for (let i = 0; i < 14; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        
        // Add 3-4 meals per day
        const mealsPerDay = Math.random() > 0.5 ? 4 : 3;
        
        for (let j = 0; j < mealsPerDay; j++) {
          const meal = demoMeals[Math.floor(Math.random() * demoMeals.length)];
          mealPromises.push(
            prisma.meal.create({
              data: {
                userId: user.id,
                date: date,
                ...meal
              }
            })
          );
        }
      }
      
      await Promise.all(mealPromises);
      console.log(`✓ Created ${mealPromises.length} meals`);

      // Update profile weight history (simulate weight changes)
      if (i === 0) {
        // For the first user, add some weight progression
        console.log(`Updating weight progression for ${user.email}...`);
        for (let day = 7; day >= 0; day--) {
          const date = new Date();
          date.setDate(date.getDate() - day);
          const weightChange = (7 - day) * 0.3; // Gradual weight loss
          
          await prisma.userProfile.update({
            where: { userId: user.id },
            data: {
              currentWeight: demoUser.profile.currentWeight - weightChange,
              updatedAt: date
            }
          });
        }
        console.log(`✓ Updated weight progression`);
      }
    }

    console.log('✅ Demo data seeding completed successfully!');
    console.log('\nDemo accounts:');
    demoUsers.forEach(user => {
      console.log(`  Email: ${user.email}`);
      console.log(`  Password: ${user.password}`);
      console.log('');
    });

  } catch (error) {
    console.error('❌ Error seeding demo data:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run the seed function if this file is executed directly
if (require.main === module) {
  seedDemoData()
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}

export { seedDemoData };
