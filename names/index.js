const peopleNames = require("../country/state/city")
const getFirstNames = require("../utilities/utils")

const getPeopleInCity = (list = peopleNames) => getFirstNames(list)

module.exports = getPeopleInCity