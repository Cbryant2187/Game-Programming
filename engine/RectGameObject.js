class RectGameObject extends GameObject{
    constructor(name, tags, layer){
        super(name, tags, layer)
        this.components[0] = new RectTransform()
    }

    /** 
     * @returns{RectTransform} The transform
    */
    get transform() {
        return /** @type {RectTransform} */ (this.components[0]);
    }
}