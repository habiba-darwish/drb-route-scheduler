// src/services/schedule.service.js
const Driver = require('../models/driver.model');
const RouteAssignment = require('../models/assisgnmet.model');

const assignDriverToRoute = async (routeId) => {
  try {
    
    const driver = await Driver.findOne({ availability: true });

    let assignmentData = {
      routeId,
      status: 'unassigned'
    };

    if (driver) {
      assignmentData.driverId = driver._id;
      assignmentData.status = 'active';

      
      driver.availability = false;
      await driver.save();
    }

    const assignment = new RouteAssignment(assignmentData);
    await assignment.save();

    return assignment;
  } catch (error) {
    throw new Error('Error assigning driver: ' + error.message);
  }
};

const getAllSchedules = async (skip = 0, limit = 5) => {
  const total = await RouteAssignment.countDocuments();

  const schedules = await RouteAssignment.find()
    .populate('driverId', 'name licenseType')
    .populate('routeId', 'startLocation endLocation distance estimatedTime')
    .skip(skip)
    .limit(limit);

  return { schedules, total };
};

module.exports = {
  assignDriverToRoute,
  getAllSchedules,
};
