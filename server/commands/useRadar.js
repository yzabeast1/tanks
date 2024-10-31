const fs = require('fs')
const logAction = require('../otherFunctions/logAction.js')
module.exports = function (req, res, cardid) {
    games = fs.readFileSync('games.json', 'utf8')
    var game=req.headers.joincode
    var player=req.headers.username
    var order=req.body.order
    if(games[game]['waiting_on_radar']&&games[game]['who_played_radar']==player){
        if(order.length!=games[game]['order'].length){
            games[game]['draw_pile']=order.concat(games[game]['draw_pile'].slice(order.length))
            fs.writeFileSync('games.json', JSON.stringify(games, null, "\t"))
            res.end();
        }
        else res.end("invalid number of cards")
    }
    else res.end();
}