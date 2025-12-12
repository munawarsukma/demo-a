const GREETING = 'Hello worldXXX';

module.exports = async (req, res) => {
    res.send({
        greeting: GREETING,
    });
};
