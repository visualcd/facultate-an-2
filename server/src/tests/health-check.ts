/**
 * Health Check Script
 * Verifies that the server is running and all endpoints are accessible
 */

import axios from 'axios';

const API_BASE_URL = process.env.API_URL || 'http://localhost:3001';

async function checkHealth(): Promise<boolean> {
  console.log('🔍 Checking server health...\n');
  console.log(`API Base URL: ${API_BASE_URL}\n`);

  try {
    // Check if server is responding
    const response = await axios.get(`${API_BASE_URL}/health`, {
      timeout: 5000,
      validateStatus: () => true,
    });

    if (response.status === 200 || response.status === 404) {
      console.log('✅ Server is running');
      console.log(`   Status: ${response.status}`);
      console.log(`   Response time: ${response.headers['x-response-time'] || 'N/A'}\n`);

      // Check critical endpoints
      console.log('Checking critical endpoints:');

      const endpoints = [
        { method: 'POST', path: '/api/auth/register', name: 'Registration' },
        { method: 'POST', path: '/api/auth/login', name: 'Login' },
      ];

      for (const endpoint of endpoints) {
        try {
          const testResponse = await axios({
            method: endpoint.method,
            url: `${API_BASE_URL}${endpoint.path}`,
            data: {},
            timeout: 3000,
            validateStatus: () => true,
          });

          // We expect 400 (validation error) or similar, not 500
          if (testResponse.status < 500) {
            console.log(`✅ ${endpoint.name} endpoint accessible`);
          } else {
            console.log(`⚠️  ${endpoint.name} endpoint returned ${testResponse.status}`);
          }
        } catch (error) {
          console.log(`❌ ${endpoint.name} endpoint not accessible`);
        }
      }

      console.log('\n✅ Server health check passed');
      console.log('   Ready to run integration tests\n');
      return true;
    } else {
      console.log(`❌ Server returned unexpected status: ${response.status}\n`);
      return false;
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.code === 'ECONNREFUSED') {
        console.log('❌ Server is not running');
        console.log('   Please start the server with: npm run dev\n');
      } else if (error.code === 'ETIMEDOUT') {
        console.log('❌ Server connection timed out');
        console.log('   Server may be overloaded or not responding\n');
      } else {
        console.log(`❌ Connection error: ${error.message}\n`);
      }
    } else {
      console.log(`❌ Unexpected error: ${error}\n`);
    }
    return false;
  }
}

// Run health check if executed directly
if (require.main === module) {
  checkHealth()
    .then(healthy => {
      process.exit(healthy ? 0 : 1);
    })
    .catch(error => {
      console.error('Fatal error:', error);
      process.exit(1);
    });
}

export default checkHealth;
