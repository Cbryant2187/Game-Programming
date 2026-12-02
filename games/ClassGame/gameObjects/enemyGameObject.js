class BTDoNothing{
    update(gameObject){
        return BehaviorTree.RUNNING
    }
}

class BTFire{
    update(gameObject){
        instantiate(new EnemyLaserGameObject(), gameObject.transform.clone())
        return BehaviorTree.SUCCEEDED
    }
}

class BTMove{
    constructor(speed, duration){
        this.speed = speed
        this.duration = duration
        this.startTime = Time.time
    }
    update(gameObject){
        if(Time.time > this.startTime + this.duration){
            return BehaviorTree.SUCCEEDED
        }
        //else
        gameObject.transform.position.x += this.speed * Time.deltaTime
        return BehaviorTree.RUNNING
    }
    reset(){
        this.startTime = Time.deltaTime
    }
}

class EnemyGameObject extends GameObject{
    constructor(){
        super("Enemy", ["Enemy"], "ships")
        this.addComponent(new Polygon(), {fillStyle: "green", points:Assets.triangle})
        //this.addComponent(new EnemyController())
        this.addComponent(new Health(), {health:2})
        this.addComponent(new Collider())

        const behaviorTree = new BehaviorTree()

        behaviorTree.root = new BTDoNothing
        this.addComponent(behaviorTree)
    }
}