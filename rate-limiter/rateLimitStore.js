class RateLimitStore {
  constructor() {
    this.storage = new Map();
  }

  get(userId) {
    return this.storage.get(userId) || [];
  }

  set(userId, timestamps) {
    this.storage.set(userId, timestamps);
  }

  cleanup() {
    console.log("Housekeeping: Cleaning up stale users...");
    for (const [userId, timestamps] of this.storage.entries()) {
      if (timestamps.length === 0) {
        this.storage.delete(userId);
      }
    }
  }
}

module.exports = RateLimitStore;
