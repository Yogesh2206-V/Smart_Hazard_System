const unsafeSecrets = new Set([
  'replace_with_a_long_random_secret',
  'generate_a_unique_32_character_or_longer_secret',
  'your_jwt_secret',
  'secret',
]);

export function validateSecurityConfiguration() {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret || secret.length < 32 || unsafeSecrets.has(secret.toLowerCase()) || /^(replace|change|your|placeholder|example)[_-]/i.test(secret)) {
    throw new Error('JWT_SECRET must be a unique, non-placeholder value of at least 32 characters.');
  }
}
