
// --- Helper function for simulated delay ---
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const randomDelay = (min = 200, max = 500) => Math.floor(Math.random() * (max - min + 1) + min);

// --- Simulated API call functions ---
// These functions mimic the Python script's API calls by logging progress and returning promises.
// They are designed to simulate a real-world asynchronous process.

const appconfig = async (logProgress: (message: string) => void) => {
  await wait(randomDelay());
  logProgress("✓ App config completed");
};

const login = async (logProgress: (message: string) => void): Promise<string> => {
  await wait(randomDelay());
  // Simulate a chance of failure
  if (Math.random() < 0.05) { // 5% chance to fail login
    logProgress("✗ Login failed: Invalid credentials");
    throw new Error("Login failed");
  }
  logProgress("✓ Login completed");
  return `AUTH_TOKEN_${Date.now()}`; // Return a mock token
};

const versionControl = async (logProgress: (message: string) => void) => {
  await wait(randomDelay());
  logProgress("✓ Version control completed");
};

const getProperties = async (logProgress: (message: string) => void) => {
  await wait(randomDelay());
  logProgress("✓ Properties retrieved");
};

const update_1 = async (logProgress: (message: string) => void, radioId: string): Promise<string> => {
  await wait(randomDelay(400, 800));
  const seq = `SEQ_${Date.now()}`;
  logProgress(`✓ Update 1 completed - Seq: ${seq}`);
  return seq;
};

const getCRM = async (logProgress: (message: string) => void) => {
  await wait(randomDelay());
  logProgress("✓ CRM information retrieved");
};

const dbUpdate = async (logProgress: (message: string) => void) => {
  await wait(randomDelay());
  logProgress("✓ Database updated");
};

const blocklist = async (logProgress: (message: string) => void) => {
  await wait(randomDelay());
  logProgress("✓ Device blocklist checked");
};

const oracle = async (logProgress: (message: string) => void) => {
  await wait(randomDelay(300, 600));
  logProgress("✓ Oracle check completed");
};

const createAccount = async (logProgress: (message: string) => void): Promise<boolean> => {
  await wait(randomDelay(500, 1000));
  if (Math.random() < 0.1) { // 10% chance for account creation to fail
      logProgress("✗ Account creation failed: Radio ID ineligible");
      return false;
  }
  logProgress("✓ Account created successfully");
  return true;
};

const update_2 = async (logProgress: (message: string) => void): Promise<boolean> => {
  await wait(randomDelay(400, 800));
  logProgress("✓ Final update completed successfully");
  return true;
};

// --- Main orchestration function ---
export const runActivation = async (radioId: string, logProgress: (message: string) => void): Promise<void> => {
  logProgress(`Starting activation for Radio ID: ${radioId.toUpperCase()}`);

  const authToken = await login(logProgress);
  await appconfig(logProgress);
  await versionControl(logProgress);
  await getProperties(logProgress);
  const seq = await update_1(logProgress, radioId);
  await getCRM(logProgress);
  await dbUpdate(logProgress);
  await blocklist(logProgress);
  await oracle(logProgress);

  const accountSuccess = await createAccount(logProgress);
  if (!accountSuccess) {
      throw new Error("Account creation failed");
  }

  const updateSuccess = await update_2(logProgress);
  if (!updateSuccess) {
      throw new Error("Final update failed");
  }

  await wait(500); // Final pause for dramatic effect
  logProgress("🎉 Activation completed successfully!");
};
