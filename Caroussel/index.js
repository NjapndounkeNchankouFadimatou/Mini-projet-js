class Carousel {
    constructor(element , options = {}){
        this.element = element; // ici l'ement represente le caroussel1
        this.option = Object.assign({},{ //fusionne plusieurs objet 
            visibleItem: 1, // si la valeur n'est pas defini alors celle ci est utiliser 
            pairScroll: 2
        } , options);

        this.root = this.createDivWithClass('carrousel');
        this.items_container = this.createDivWithClass('contain');
        this.root.appendChild(this.items_container);
        this.element.appendChild(this.root);
        this.enfant = [].slice(element.children);
        this.enfant.forEach((child) =>{
            let items = this.createDivWithClass('item')
            this.item_container.appendChild(item);
        })
    }
    createDivWithClass(className) {
        const div = document.createElement('div');
        div.classList.add(className);
        return div;
    }


}


new Carousel(document.querySelector('caroussel1'),{
    visibleItem: 2,
    pairScroll: 2
})