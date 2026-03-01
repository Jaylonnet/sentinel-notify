const RateLimitStore = require("./rateLimitStore");
const RateLimiter = require("./rateLimitService");
const alertEmitter = require("../notification-system/app");

const rateLimitStore = new RateLimitStore();
const rateLimiter = new RateLimiter(rateLimitStore, 100, 10000, alertEmitter);

setInterval(() => {
  rateLimitStore.cleanup();
}, 30000);

async function simulateRequests() {
  for (let i = 0; i < 103; i++) {
    const allowed = await rateLimiter.isAllowed("user_1");
    allowed
      ? console.log(`Request ${i} OK`)
      : console.log(`Request ${i} BLOCKED`);
  }
}

simulateRequests();
