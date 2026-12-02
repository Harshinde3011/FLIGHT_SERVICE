'use strict';
import { Model } from "sequelize";

export default(sequelize, DataTypes) => {
  class Airport extends Model {
    /**
     * Put model relationships here so Sequelize can connect the models
     * after all of them have been loaded. The `models/index` file calls
     * this method automatically; use it when you need to define associations.
     */
    static associate(models) {
      // Use belongsTo when this model holds the foreign key. Each airport
      // stores a cityId, so an airport belongs to one city.
      this.belongsTo(models.City, {
        foreignKey: 'cityId',
        onDelete: 'CASCADE'
      });

      // Use hasMany when the other model holds the foreign key. Flights store
      // an arrivalAirportId, so one airport can be the arrival airport for
      // many flights. `as` gives this relationship a readable name in queries.
      this.hasMany(models.Flight, {
        as: 'arrivals',
        foreignKey: 'arrivalAirportId',
        sourceKey: 'code',
        onDelete: 'CASCADE'
      });

      // This is another hasMany relationship: flights store a
      // departureAirportId, so one airport can be the departure airport for
      // many flights. The alias distinguishes it from the arrivals above.
      this.hasMany(models.Flight, {
        as: 'departures',
        foreignKey: 'departureAirportId',
        sourceKey: 'code',
        onDelete: 'CASCADE'
      });
    }
  }
  Airport.init({
    name: { type: DataTypes.STRING, allowNull: false },
    code: { type: DataTypes.STRING, allowNull:false, unique: true},
    address: { type: DataTypes.STRING },
    cityId: {type: DataTypes.INTEGER, allowNull: false }
  }, {
    sequelize,
    modelName: 'Airport',
  });
  return Airport;
};

// npx sequelize migration:generate --name update-city-airport-association, which will generate new file in migration where we will write code for association of 2 tables
// js level control
