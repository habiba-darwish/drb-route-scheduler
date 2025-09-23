const scheduleService = require('../services/schedule.service');

const getSchedule = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const { schedules, total } = await scheduleService.getAllSchedules(skip, limit);

    res.status(200).json({
      page,
      limit,
      total,
      nbHits: schedules.length,
      schedules
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getSchedule,
};
