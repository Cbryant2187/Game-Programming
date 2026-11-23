class RLHorizontalObstacleComponent extends Component{
    update(){
        if(Globals.obX < 0){
            this.transform.position.x -= 5 + (Globals.difficulty / 2)
        } else {
            this.transform.position.x += 5 + (Globals.difficulty / 2)
        }

        if(this.transform.position.x > 675 || this.transform.position.x < -675){
            this.gameObject.destroy()
        }
    }
}