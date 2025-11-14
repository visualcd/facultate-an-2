// Validation schemas for Fastify routes using JSON Schema

export const authSchemas = {
  register: {
    body: {
      type: 'object',
      required: ['email', 'password'],
      properties: {
        email: {
          type: 'string',
          format: 'email',
          minLength: 3,
          maxLength: 255,
        },
        password: {
          type: 'string',
          minLength: 6,
          maxLength: 100,
        },
      },
    },
  },
  login: {
    body: {
      type: 'object',
      required: ['email', 'password'],
      properties: {
        email: {
          type: 'string',
          format: 'email',
        },
        password: {
          type: 'string',
          minLength: 1,
        },
      },
    },
  },
};

export const profileSchemas = {
  update: {
    body: {
      type: 'object',
      properties: {
        height: {
          type: 'number',
          minimum: 50,
          maximum: 300,
        },
        currentWeight: {
          type: 'number',
          minimum: 20,
          maximum: 500,
        },
        targetWeight: {
          type: 'number',
          minimum: 20,
          maximum: 500,
        },
        age: {
          type: 'number',
          minimum: 1,
          maximum: 150,
        },
        gender: {
          type: 'string',
          enum: ['male', 'female', 'other'],
        },
        activityLevel: {
          type: 'string',
          enum: ['sedentary', 'light', 'moderate', 'active', 'very_active'],
        },
      },
    },
  },
};

export const workoutSchemas = {
  create: {
    body: {
      type: 'object',
      required: ['date', 'exerciseName', 'sets', 'reps'],
      properties: {
        date: {
          type: 'string',
          format: 'date-time',
        },
        exerciseName: {
          type: 'string',
          minLength: 1,
          maxLength: 255,
        },
        sets: {
          type: 'number',
          minimum: 1,
          maximum: 100,
        },
        reps: {
          type: 'number',
          minimum: 1,
          maximum: 1000,
        },
        weight: {
          type: 'number',
          minimum: 0,
          maximum: 1000,
        },
        duration: {
          type: 'number',
          minimum: 0,
          maximum: 1440, // 24 hours in minutes
        },
        notes: {
          type: 'string',
          maxLength: 1000,
        },
      },
    },
  },
  update: {
    body: {
      type: 'object',
      properties: {
        date: {
          type: 'string',
          format: 'date-time',
        },
        exerciseName: {
          type: 'string',
          minLength: 1,
          maxLength: 255,
        },
        sets: {
          type: 'number',
          minimum: 1,
          maximum: 100,
        },
        reps: {
          type: 'number',
          minimum: 1,
          maximum: 1000,
        },
        weight: {
          type: 'number',
          minimum: 0,
          maximum: 1000,
        },
        duration: {
          type: 'number',
          minimum: 0,
          maximum: 1440,
        },
        notes: {
          type: 'string',
          maxLength: 1000,
        },
      },
    },
  },
};

export const mealSchemas = {
  create: {
    body: {
      type: 'object',
      required: ['date', 'name', 'mealType', 'calories', 'protein', 'carbs', 'fats'],
      properties: {
        date: {
          type: 'string',
          format: 'date-time',
        },
        name: {
          type: 'string',
          minLength: 1,
          maxLength: 255,
        },
        mealType: {
          type: 'string',
          enum: ['breakfast', 'lunch', 'dinner', 'snack'],
        },
        calories: {
          type: 'number',
          minimum: 0,
          maximum: 10000,
        },
        protein: {
          type: 'number',
          minimum: 0,
          maximum: 1000,
        },
        carbs: {
          type: 'number',
          minimum: 0,
          maximum: 1000,
        },
        fats: {
          type: 'number',
          minimum: 0,
          maximum: 1000,
        },
        notes: {
          type: 'string',
          maxLength: 1000,
        },
      },
    },
  },
  update: {
    body: {
      type: 'object',
      properties: {
        date: {
          type: 'string',
          format: 'date-time',
        },
        name: {
          type: 'string',
          minLength: 1,
          maxLength: 255,
        },
        mealType: {
          type: 'string',
          enum: ['breakfast', 'lunch', 'dinner', 'snack'],
        },
        calories: {
          type: 'number',
          minimum: 0,
          maximum: 10000,
        },
        protein: {
          type: 'number',
          minimum: 0,
          maximum: 1000,
        },
        carbs: {
          type: 'number',
          minimum: 0,
          maximum: 1000,
        },
        fats: {
          type: 'number',
          minimum: 0,
          maximum: 1000,
        },
        notes: {
          type: 'string',
          maxLength: 1000,
        },
      },
    },
  },
};
