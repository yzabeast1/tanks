const fs = require('fs')
const logAction = require('../otherFunctions/logAction.js')
module.exports = function (req, res, cardid) {
    var games=fs.readFileSync('games.json', 'utf8')
    var game=req.headers.joincode
    var player=req.headers.username
    games[game]['waiting_on_radar']=true
    games[game]["who_played_radar"]=player
    fs.writeFileSync('games.json', JSON.stringify(games, null, "\t"))
}