class BTVerticalObstacleComponent extends Component{
    speed = 200
    mega = false
    step = 0

    start(){
        if (this.gameObject.tags.includes("Mega")){
            this.speed *= 0.75
            this.mega = true
        }
        
    }

    update(){

        const regularSpeed = this.speed + (Globals.difficulty / 2)

        if(this.transform.position.y < -350 || this.transform.position.y > 350){
            this.gameObject.destroy()
        }
        
        if(Globals.obY < 0){
            if (Globals.verticalSwerve == 1 || this.step != 0){

                if (this.step < 15) {
                    this.transform.position.y -= (regularSpeed * 0.1) * Time.deltaTime
                    this.step++ 

                } else if (this.step < 30) {
                    this.transform.position.y -= (regularSpeed * 0.5) * Time.deltaTime
                    this.step++

                } else if (this.step < 45) {
                    this.transform.position.y -= (regularSpeed * .80) * Time.deltaTime
                    this.step++

                } else {
                    this.transform.position.y -= regularSpeed * Time.deltaTime
                    Globals.verticalSwerve = 0
                    this.step = 0
                }

            } else {
                
                Globals.verticalSwerve = 0
                this.transform.position.y -= regularSpeed * Time.deltaTime

            }

        } else {

            if (Globals.verticalSwerve == 0 || this.step > 0){

                if (this.step < 15) {
                    this.transform.position.y += (regularSpeed * 0.1) * Time.deltaTime
                    this.step++

                } else if (this.step < 30) {
                    this.transform.position.y += (regularSpeed * 0.50) * Time.deltaTime
                    this.step++

                } else if (this.step < 45) {
                    this.transform.position.y += (regularSpeed * .80) * Time.deltaTime
                    this.step++

                } else {
                    this.transform.position.y += regularSpeed * Time.deltaTime
                    Globals.verticalSwerve = 1
                    this.step = 0
                }

            } else {

                Globals.verticalSwerve = 1
                this.transform.position.y += regularSpeed * Time.deltaTime

            }
        }

        if (this.mega){
            const obstacles = GameObject.findGameObjectsWithTag("Small")
            for(const obstacle of obstacles){
                if(Collisions.isCollisionPolygonPolygon(this.gameObject, obstacle)){
                    obstacle.destroy()

                }
            }
        }
    }
}