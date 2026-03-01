class RateLimiter {
  constructor(store, limit, windowMs, eventEmitter) {
    this.store = store;
    this.limit = limit;
    this.windowMs = windowMs;
    this.eventEmitter = eventEmitter;
  }

  async isAllowed(userId) {
    const now = Date.now();
    const cutOff = now - this.windowMs;

    let history = this.store.get(userId);

    const filteredTimestamps = history.filter((ts) => ts > cutOff);

    if (filteredTimestamps.length >= this.limit) {
      this.store.set(userId, filteredTimestamps);
      const alertType = "security_alert";
      this.eventEmitter.emit(alertType, {
        type: alertType,
        message: `SECURITY: User ${userId} is spamming the API!`,
        priority: "high",
      });
      return false;
    }

    filteredTimestamps.push(now);
    this.store.set(userId, filteredTimestamps);
    return true;
  }
}

module.exports = RateLimiter;
