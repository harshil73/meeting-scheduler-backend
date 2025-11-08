const moment = require("moment");

const isWithinBusinessHours = (start, end) => {
  const businessStart = moment(process.env.BUSINESS_START, "HH:mm");
  const businessEnd = moment(process.env.BUSINESS_END, "HH:mm");
  const startTime = moment(start, "HH:mm");
  const endTime = moment(end, "HH:mm");

  return startTime.isSameOrAfter(businessStart) && endTime.isSameOrBefore(businessEnd);
};

 const isValidDuration = (start, end) => {
  const diff = moment(end, "HH:mm").diff(moment(start, "HH:mm"), "minutes");
  return diff >= 30 && diff <= 240; // 30 mins to 4 hours
};

module.exports = {isWithinBusinessHours,isValidDuration}