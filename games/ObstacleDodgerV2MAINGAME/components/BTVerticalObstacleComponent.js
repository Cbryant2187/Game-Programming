class BTVerticalObstacleComponent extends Component{
    speed = 2
    mega = 0

    start(){
        if (this.gameObject.tags.includes("Mega")){
            this.speed = 1
            this.mega = 1
        }
    }

    update(){
        
        if(Globals.obY < 0){
            this.transform.position.y -= this.speed + (Globals.difficulty / 2)
        } else {
            this.transform.position.y += this.speed + (Globals.difficulty / 2)
        }

        if(this.transform.position.y < -350 || this.transform.position.y > 350){
            this.gameObject.destroy()
        }

        if (this.mega > 0){
            const obstacles = GameObject.findGameObjectsWithTag("Small")
            for(const obstacle of obstacles){
                if(Collisions.isCollisionPolygonPolygon(this.gameObject, obstacle)){
                    obstacle.destroy()

                }
            }
        }
    }
}