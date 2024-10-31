module.exports = function gameState(req, res) {
    joincode = req.headers.joincode
    username = req.headers.username
    fs.readFile('games.json', 'utf8', (err, data) => {
        var games = JSON.parse(data)
        if (games[joincode] != null) {
            var game = games[joincode]
            if(!game["waiting_on_radar"])delete game['draw_pile']
            else if(game["who_played_radar"]!=username)delete game['draw_pile']
            else {
                var playerCount=game[order].length
                game['draw_pile'].splice(0,playerCount)
            }
            for (var i = 0; i < game.order.length; i++) {
                if (game.order[i] != username) {
                    var temp = []
                    for (var j = 0; j < game.players[game.order[i]]['hand'].length; j++) {
                        temp.push(-1)
                    }
                    game.players[game.order[i]].hand = temp
                }
            }
            res.end(JSON.stringify(game))
        }
        res.end()
    })
}