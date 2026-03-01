const db = {
  alerts: [],
  async save(alertData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const savedAlert = { id: Date.now(), ...alertData };
        this.alerts.push(savedAlert);
        resolve(savedAlert);
      }, 50);
    });
  },
};

module.exports = db;
