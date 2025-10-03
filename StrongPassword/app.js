function minimumNumber(n, password) {
  
  password = String(password);

  let missing = 0;
  if (!/[0-9]/.test(password)) missing++;
  if (!/[a-z]/.test(password)) missing++;
  if (!/[A-Z]/.test(password)) missing++;
  if (!/[!@#$%^&*()\-+]/.test(password)) missing++;

  
  return Math.max(missing, 6 - n);
}