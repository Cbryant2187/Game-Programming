class PlayerImitationController extends Component{
    timer = 2

    start(){
        
    }
    update(){
        this.timer--
        if(this.timer <= 0){
            this.gameObject.destroy()
        }
    }
}
