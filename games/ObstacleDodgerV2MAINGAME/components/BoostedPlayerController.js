class BoostedPlayerController extends Component{
    timeLimit = 180
    speed = 500
    warning = 0
    iframes = 0
    
    start(){
        Globals.shield = 0
    }

    update(){

        if(this.iframes > 0){
            this.iframes--
        }

        this.timeLimit--

        if (Input.keysDown.includes("ArrowRight") || Input.keysDown.includes("KeyD"))
            this.transform.position.x += Time.deltaTime * this.speed

        if (Input.keysDown.includes("ArrowLeft") || Input.keysDown.includes("KeyA"))
            this.transform.position.x -= Time.deltaTime * this.speed


        if (Input.keysDown.includes("ArrowUp") || Input.keysDown.includes("KeyW"))
            this.transform.position.y -= Time.deltaTime * this.speed

        if (Input.keysDown.includes("ArrowDown") || Input.keysDown.includes("KeyS"))
            this.transform.position.y += Time.deltaTime * this.speed

        const objectives = GameObject.findGameObjectsWithTag("Objective")
        for(const objective of objectives){
            if(Collisions.isCollisionPolygonPolygon(this.gameObject, objective)){
                let newX = Math.floor(Math.random() * (-500 - 500 + 1)) + 500;
                let newY = Math.floor(Math.random() * (-200 - 175 + 1)) + 175;
                instantiate(new ObjectiveGameObject(), new Vector2(newX, newY))
                
                if (Globals.levelTracker == 4){
                    instantiate(new AttackObjectiveObject, this.gameObject.transform.position.clone())
                    
                } else {
                    Globals.points = Globals.points + 1
                    console.log(Globals.points)

                }

                objective.destroy()
            }
        }

    
                
        if(Globals.levelTracker == 4){
            if(this.iframes == 0){
                const bosses = GameObject.findGameObjectsWithTag("EvilSquare")
                for(const boss of bosses){
                    if(Collisions.isCollisionPolygonPolygon(this.gameObject, boss)){
                        Globals.bossHealth--
                        this.iframes = 25
                    }
                }

                const obstacles = GameObject.findGameObjectsWithTag("Small")
                for(const obstacle of obstacles){
                    if(Collisions.isCollisionPolygonPolygon(this.gameObject, obstacle)){
                        obstacle.destroy()
                    }
                }
            }

        } else {

            const obstacles = GameObject.findGameObjectsWithTag("Small")
            for(const obstacle of obstacles){
                if(Collisions.isCollisionPolygonPolygon(this.gameObject, obstacle)){
                obstacle.destroy()
                }
            }
            const Mobstacles = GameObject.findGameObjectsWithTag("Mega")
            for(const Mobstacle of Mobstacles){
                if(Collisions.isCollisionPolygonPolygon(this.gameObject, Mobstacle)){
                Mobstacle.destroy()
                }
            }
        }

        if (this.timeLimit <= 35){

            if(this.warning > 2){
                instantiate(new PlayerImitationObject, this.gameObject.transform.position.clone())
                this.warning = 0
            } else {
                this.warning++
            }

            if(this.timeLimit <= 0){
                instantiate(new SquareGameObject, this.gameObject.transform.position.clone())
                this.gameObject.destroy()
            }
        }
    }
}
