class BehaviorTree extends Component{
    static RUNNING = 0
    static FAILED = 1
    static SUCCEEDED = 2

    root

    update(){
        this.root.update(this.gameObject)
    }
}

class BTSequence{
    contructor(children){
        this.children = children
        this.index = 0
    }
    update(gameObject){
        const result = this.children[this.index].updsate(gameObject)
        if(result == BehaviorTree.RUNNING){

        } else {
            this.index = (this.index+1) % this.children.length
        }
    }
}

class BTWait{
    constructor(duration){
        this.duration = duration
        this.reset()
    }
    update(gameObject){
        if(Time.time > this.startTime + this.duration)
            return BehaviorTree
    }
}

class BTParallel{
    constructor(children){
        this.children = children
    }
    update(gameObject){
        this.children.forEach(c=>c.update(gameObject))
    }
    reset(){
        this.children.forEach(c=>c.reset())
    }
}
