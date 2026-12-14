class ClearBoardPowerUpController extends Component{
    start(){
        
    }
    update(){
        const players = GameObject.findGameObjectsWithTag("Player")

        for(const player of players){
            if(Collisions.isCollisionPolygonPolygon(this.gameObject, player)){

                if(Globals.levelTracker == 4){
                    const bosses = GameObject.findGameObjectsWithTag("EvilSquare")
                    for(const boss of bosses){
                        
                        Globals.bossHealth--

                    }

                    const obstacles = GameObject.findGameObjectsWithTag("Small")
                    for(const obstacle of obstacles){
                        obstacle.destroy()
                        this.gameObject.destroy()
                    }

                } else {
                    const obstacles = GameObject.findGameObjectsWithTag("Obstacle")
                    for(const obstacle of obstacles){
                        obstacle.destroy()
                        this.gameObject.destroy()
                    }
                }
            }
        }
    }
}
