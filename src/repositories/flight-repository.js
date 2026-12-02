import db from "../models/index.js"
import { col, Sequelize,Op } from "sequelize";
import CrudRepository from "./crud-repository.js"

class FlightRepository extends CrudRepository{
    constructor(){
        super(db.Flight);
    }

    getAllFlights(filter, sortFilter) {
        // Fetch matching flights and their related details in one query.
        // `filter` controls which flights are returned; `sortFilter` controls
        // their order.
        const response = db.Flight.findAll({
            where: filter,
            order: sortFilter,
            include: [{
                // Include the airplane assigned to each flight.
                model: db.Airplane,
                required: true
            },
            {
                // A flight's departure airport is identified by this alias,
                // which must match the association name on the Flight model.
                // Include only the airport name and cityId, plus the city's
                // name and code, to keep the result focused.
                model: db.Airport,
                required: true,
                as: "departureAirport",
                attributes: ['name', 'cityId'],
                include: {
                    model: db.City,
                    attributes: ['name', 'cityCode']
                }
            },
            {
                // Include the arrival airport using its separate association
                // alias. `required: true` means flights without a matching
                // arrival airport are left out of the results.
                model: db.Airport,
                required: true,
                as: "arrivalAirport",
                attributes: ['name', 'cityId']
            }
            ]
        })
        return response;
    }
}

export default FlightRepository;
