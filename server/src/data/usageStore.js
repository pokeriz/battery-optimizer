//temporary in-memory storage
//This will reset when the server restarts

const usageData = []
const addUsage = (entry) => {
    usageData.push(entry);
};

const getUsage = () => {
    return usageData;
};

module.exports = {
    addUsage, 
    getUsage
};
