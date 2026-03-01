const { EventEmitter } = require("node:events");
const AlertService = require("./alertService");
const db = require("./database");

const alertEmitter = new EventEmitter();
const alertService = new AlertService(db, alertEmitter);

alertEmitter
  .on("error", function (err) {
    console.error(err);
  })
  .on("alert_processed", function (alertData) {
    const { type } = alertData;
    this.emit(type, alertData);
  })
  .on("email", function email(alertData) {
    console.log(`Sending Email: [${alertData.message}]`);
  })
  .on("sms", function sms(alertData) {
    alertData.priority === "high"
      ? console.log(`Sending SMS for HIGH sev: [${alertData.message}]`)
      : null;
  })
  .on("security_alert", function securityAlert(alertData) {
    console.log(alertData.message);
  });

module.exports = alertEmitter;
