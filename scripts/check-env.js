/**
 * Environment Variable Health Check
 * Run this script to verify your environment variables are properly configured
 * Usage: node scripts/check-env.js
 */

const requiredEnvVars = [
  'NEXT_PUBLIC_FIREBASE_API_KEY',
  'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
  'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
  'NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET',
  'NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
  'NEXT_PUBLIC_FIREBASE_APP_ID',
];

const optionalEnvVars = [
  'NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID',
  'NEXT_PUBLIC_APP_NAME',
  'NEXT_PUBLIC_APP_URL',
];

console.log('🔍 Checking Environment Variables...\n');

// Check required variables
console.log('📋 Required Variables:');
const missingRequired = [];
requiredEnvVars.forEach(varName => {
  const value = process.env[varName];
  if (value) {
    console.log(`✅ ${varName}: ${value.substring(0, 10)}...`);
  } else {
    console.log(`❌ ${varName}: Missing`);
    missingRequired.push(varName);
  }
});

// Check optional variables
console.log('\n📋 Optional Variables:');
optionalEnvVars.forEach(varName => {
  const value = process.env[varName];
  if (value) {
    console.log(`✅ ${varName}: ${value}`);
  } else {
    console.log(`⚪ ${varName}: Not set (optional)`);
  }
});

// Summary
console.log('\n📊 Summary:');
if (missingRequired.length === 0) {
  console.log('🎉 All required environment variables are configured!');
  console.log('🚀 Your Firebase configuration should work correctly.');
} else {
  console.log(`❌ Missing ${missingRequired.length} required variables:`);
  missingRequired.forEach(varName => {
    console.log(`   - ${varName}`);
  });
  console.log('\n💡 Please check your .env.local file and add the missing variables.');
  console.log('📖 See .env.example for the expected format.');
  process.exit(1);
}

console.log('\n🔐 Security Reminder:');
console.log('- Never commit .env.local to version control');
console.log('- Keep your Firebase credentials secure');
console.log('- Use different Firebase projects for development and production');
