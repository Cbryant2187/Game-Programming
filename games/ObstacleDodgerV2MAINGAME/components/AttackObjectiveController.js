class AttackObjectiveController extends Component{
    speed = 300
    bossX = 0
    bossY = 0

    start(){
        
    }

    update(){
        this.transform.rotation += 0.4

        const bosses = GameObject.findGameObjectsWithTag("EvilSquare")
        for(const boss of bosses){
            this.bossX = boss.transform.position.x
            this.bossY = boss.transform.position.y

            if (this.bossX > this.transform.position.x){
                this.transform.position.x += (this.speed * 2) * Time.deltaTime
            } else {
                this.transform.position.x -= (this.speed * 2) * Time.deltaTime
            }

            if (this.bossY > this.transform.position.y){
                this.transform.position.y += this.speed * Time.deltaTime
            } else {
                this.transform.position.y -= this.speed * Time.deltaTime
            }


            if(Collisions.isCollisionPolygonPolygon(this.gameObject, boss)){
                Globals.bossHealth--
                this.gameObject.destroy()
            }
        }
    }
}
