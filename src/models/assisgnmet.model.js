const mongoose = require('mongoose');

const routeAssignmentSchema = new mongoose.Schema({
  driverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Driver',
    required: false, 
  },
  routeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Route',
    required: true,
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'unassigned'],
    default: 'unassigned',
  },
  assignedAt: {
    type: Date,
    default: Date.now,
  },
  finishedAt: {
    type: Date,
  }
});

module.exports = mongoose.model('RouteAssignment', routeAssignmentSchema);
