class EvilSquareController extends Component{
    speed = 300
    yMovement = 1
    xMovement = 1
    obsChoice = 1
    attackTimer = 0

    start(){

    }

    update(){

        if(Globals.bossHealth <= 0){
            Globals.points = 50
        }

        const regularSpeed = this.speed + (Globals.difficulty / 2)
        this.attackTimer++
        
        this.transform.position.y += ((regularSpeed * 1.5) * this.yMovement) * Time.deltaTime
        this.transform.position.x -= (regularSpeed * this.xMovement) * Time.deltaTime

        if(this.transform.position.y < -300){
            this.yMovement = 1
        }
            
        if (this.transform.position.y > 300){
            this.yMovement = -1  
        }

        if(this.transform.position.x > 540){
            this.xMovement = 1
        }
            
        if (this.transform.position.x < -540){
            this.xMovement = -1
        }
        
        if(this.attackTimer > 10){
            this.obsChoice = Math.random()
            if(this.obsChoice < .50){
                instantiate(new BTVerticalObstacleObject, this.transform.position.clone())
            } else if(this.obsChoice < 1){
                instantiate(new RLHorizontalObstacleObject, this.transform.position.clone())
            
            }

            this.attackTimer = 0
        }
    }
}
