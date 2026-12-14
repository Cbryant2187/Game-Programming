class PlayerController extends Component{

  speed = 415
  iframes = 0

  start(){
    Globals.death = false
  }

  update(){
        console.log(Globals.shield)

        if(this.iframes > 0){
            this.iframes--
        }

        if (Input.keysDown.includes("ArrowRight") || Input.keysDown.includes("KeyD"))
            this.transform.position.x += this.speed * Time.deltaTime

        if (Input.keysDown.includes("ArrowLeft") || Input.keysDown.includes("KeyA"))
            this.transform.position.x -= this.speed * Time.deltaTime


        if (Input.keysDown.includes("ArrowUp") || Input.keysDown.includes("KeyW"))
            this.transform.position.y -= this.speed * Time.deltaTime

        if (Input.keysDown.includes("ArrowDown") || Input.keysDown.includes("KeyS"))
            this.transform.position.y += this.speed * Time.deltaTime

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

        const obstacles = GameObject.findGameObjectsWithTag("Obstacle")
        for(const obstacle of obstacles){
            if(Collisions.isCollisionPolygonPolygon(this.gameObject, obstacle)){
                console.log("Collision")

                if (Globals.shield == 0 && this.iframes == 0){
                    Globals.death = true
                } else if (this.iframes == 0){
                    Globals.shield--
                    this.iframes = 15
                
                }
            }
        }
    }
}
