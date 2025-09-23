const Route = require('../models/route.model');
const scheduleService = require('../services/schedule.service');

const addRoute = async (req, res) => {
    const routeData = req.body;
    const newRoute = new Route(routeData);

    try {
        await newRoute.save();

        const assignment = await scheduleService.assignDriverToRoute(newRoute._id);

        res.status(201).json({
            route: newRoute,
            assignment
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    addRoute
};
