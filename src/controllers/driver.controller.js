const Driver = require('../models/driver.model');
const RouteAssignment = require('../models/assisgnmet.model'); // your assignment model


const AddDriver = async (req, res) => {
    const driver = req.body;
    const newDriver = new Driver(driver);
    try {
        await newDriver.save();
        res.status(201).json(newDriver);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

const getDriverHistory = async (req, res) => {
    const driverId = req.params.id;
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    try {
        const totalAssignments = await RouteAssignment.countDocuments({ driverId });

        const history = await RouteAssignment.find({ driverId })
            .populate('routeId', 'startLocation endLocation distance estimatedTime status')
            .sort({ assignedAt: -1 }) 
            .skip(skip)
            .limit(limit);

        if (!history) {
            return res.status(404).json({ message: 'No history found for this driver' });
        }

        res.status(200).json({
            driverId,
            totalAssignments,
            page,
            limit,
            nbHits: history.length,
            totalPages: Math.ceil(totalAssignments / limit),
            history
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


module.exports = { AddDriver, getDriverHistory };
