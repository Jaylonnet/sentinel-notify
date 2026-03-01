const db = require("./database");

class AlertService {
  constructor(db, emitter) {
    this.db = db;
    this.emitter = emitter;
  }

  async processAlert(type, message, priority) {
    const alertData = { type, message, priority, timestamp: Date.now() };
    console.log("Processing alert...");

    try {
      // Validate alert
      if (!["low", "medium", "high"].includes(priority))
        throw new Error("Priority not specified. Dismissing.");
      if (!alertData.message)
        throw new Error("Message not specified. Dismissing.");

      // Save alert
      const savedAlert = await db.save(alertData);

      // Emit alert processed
      this.emitter.emit("alert_processed", savedAlert);
    } catch (error) {
      this.emitter.emit("error", error);
    }
  }
}

module.exports = AlertService;
