const log = (level, message, data = null) => {
  const time = new Date().toISOString();
  console.log(`[${time}] [${level}] ${message}`);
  if (data) console.log(data);
};

module.exports = log;