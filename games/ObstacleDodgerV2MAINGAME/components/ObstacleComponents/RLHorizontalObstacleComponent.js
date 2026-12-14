class RLHorizontalObstacleComponent extends Component{
    speed = 230
    mega = false

    start(){
        if (this.gameObject.tags.includes("Mega")){
            this.speed *= 0.75
            this.mega = true
        }
    }

    update(){

        const regularSpeed = this.speed + (Globals.difficulty / 2)

        if(this.transform.position.x > 675 || this.transform.position.x < -675){
            this.gameObject.destroy()
        }

        
        if(Globals.obX < 0){
            if (Globals.horizontalSwerve == 1 || this.step != 0){

                if (this.step < 15) {
                    this.transform.position.x -= (regularSpeed * 0.1) * Time.deltaTime
                    this.step++ 

                } else if (this.step < 30) {
                    this.transform.position.x -= (regularSpeed * 0.5) * Time.deltaTime
                    this.step++

                } else if (this.step < 45) {
                    this.transform.position.x -= (regularSpeed * .80) * Time.deltaTime
                    this.step++

                } else {
                    this.transform.position.x -= regularSpeed * Time.deltaTime
                    Globals.horizontalSwerve = 0
                    this.step = 0
                }

            } else {
                
                Globals.horizontalSwerve = 0
                this.transform.position.x -= regularSpeed * Time.deltaTime

            }

        } else {

            if (Globals.horizontalSwerve == 0 || this.step != 0){

                if (this.step < 15) {
                    this.transform.position.x += (regularSpeed * 0.1) * Time.deltaTime
                    this.step++

                } else if (this.step < 30) {
                    this.transform.position.x += (regularSpeed * 0.50) * Time.deltaTime
                    this.step++

                } else if (this.step < 45) {
                    this.transform.position.x += (regularSpeed * .80) * Time.deltaTime
                    this.step++

                } else {
                    this.transform.position.x += regularSpeed * Time.deltaTime
                    Globals.horizontalSwerve = 1
                    this.step = 0
                }

            } else {

                Globals.horizontalSwerve = 1
                this.transform.position.x += regularSpeed * Time.deltaTime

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