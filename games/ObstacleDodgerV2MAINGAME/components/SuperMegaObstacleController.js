class SuperMegaObstacleController extends Component{
    timeSinceLastOp = 0
    flip = Math.random()

    update(){
        this.timeSinceLastOp += 1

        if(this.timeSinceLastOp > 100 - Globals.difficulty){
            this.progressOp = Math.random() * (-12 - 12) + 12

            if( this.flip < 1 ){

                if(Globals.obY < 0){
                    instantiate(new BTMegaObstacleObject(), new Vector2( this.progressOp * 50, 300))
                } else {
                    instantiate(new BTMegaObstacleObject(), new Vector2( this.progressOp * 50, -300))
                }

                this.flip += 1
            
            } else {

                if(Globals.obX < 0){
                    instantiate(new RLMegaObstacleObject(), new Vector2(625, this.progressOp * 30))
                } else {
                    instantiate(new RLMegaObstacleObject(), new Vector2(-625, this.progressOp * 30))
                }

                this.flip -= 1

            }

            


            this.timeSinceLastOp = 0

        }
    }
}
