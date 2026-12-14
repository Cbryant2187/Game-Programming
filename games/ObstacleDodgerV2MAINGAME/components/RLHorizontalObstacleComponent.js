class RLHorizontalObstacleComponent extends Component{
    speed = 3
    mega = 0

    start(){
        if (this.gameObject.tags.includes("Mega")){
            this.speed = 2
            this.mega = 1
        }
    }

    update(){
        if(Globals.obX < 0){
            this.transform.position.x -= this.speed + (Globals.difficulty / 2) * Time.deltaTime
        } else {
            this.transform.position.x += this.speed + (Globals.difficulty / 2) * Time.deltaTime
        }

        if(this.transform.position.x > 675 || this.transform.position.x < -675){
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