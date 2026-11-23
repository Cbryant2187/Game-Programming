class BoostedPlayerController extends Component{
    timeLimit = 100
    speed = 700
    warning = 0
    
    start(){
    }

    update(){
        if (Input.keysDown.includes("ArrowRight") || Input.keysDown.includes("KeyD"))
            this.transform.position.x = this.transform.position.x + Time.deltaTime * this.speed

        if (Input.keysDown.includes("ArrowLeft") || Input.keysDown.includes("KeyA"))
            this.transform.position.x = this.transform.position.x - Time.deltaTime * this.speed


        if (Input.keysDown.includes("ArrowUp") || Input.keysDown.includes("KeyW"))
            this.transform.position.y = this.transform.position.y - Time.deltaTime * this.speed

        if (Input.keysDown.includes("ArrowDown") || Input.keysDown.includes("KeyS"))
            this.transform.position.y = this.transform.position.y + Time.deltaTime * this.speed

        const objectives = GameObject.findGameObjectsWithTag("Objective")
        for(const objective of objectives){
            if(Collisions.isCollisionPolygonPolygon(this.gameObject, objective)){
                let newX = Math.floor(Math.random() * (-500 - 500 + 1)) + 500;
                let newY = Math.floor(Math.random() * (-200 - 175 + 1)) + 175;
                instantiate(new ObjectiveGameObject(), new Vector2(newX, newY))
                
                Globals.points = Globals.points + 1
                console.log(Globals.points)

                objective.destroy()
            }
        }

        const obstacles = GameObject.findGameObjectsWithTag("Obstacle")
        for(const obstacle of obstacles){
            if(Collisions.isCollisionPolygonPolygon(this.gameObject, obstacle)){
                obstacle.destroy()

            }
        }

        this.timeLimit--

        if (this.timeLimit <= 25){

            if(this.warning > 2){
                instantiate(new PlayerImitationObject, this.gameObject.transform.position.clone())
                this.warning = 0
            } else {
                this.warning++
            }

            if( this.timeLimit <= 0){
                instantiate(new SquareGameObject, this.gameObject.transform.position.clone())
                this.gameObject.destroy()
            }
        }
    }
}
