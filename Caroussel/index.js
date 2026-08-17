class Carousel {
    constructor(element , options = {}){
        this.currentItem = 0;
        this.element = element; // ici l'element represente le caroussel1
 
        this.option = Object.assign({}, {
            visibleItem: 1,
            pairScroll: 1
        }, options);

       

        this.enfant = Array.from(element.children);
        let ratio = this.enfant.length / this.option.visibleItem;

        this.items_container = this.createDivWithClass('contain');
        this.items_container.style.width = (ratio * 100) + '%' ; 
        this.items_container.style.position = 'relative'
        this.element.appendChild(this.items_container);
        this.enfant.forEach((child) =>{
            this.items_container.appendChild(child);
        })
       this.navigation()
    }
     
    goToItem(index){
        if(index < 0){
            index = this.enfant.length - this.option.visibleItem;
        }
        else if(index >= this.enfant.length || this.currentItem + this.enfant[this.option.visibleItem] === undefined){
            index = 0;
        }
    const ratioTranslate = index * 100 / this.enfant.length;
    this.items_container.style.transform = `translate3d(-${ratioTranslate}%, 0, 0)`; // translate X,Y,Z
    this.currentItem = index;
    
    }

    next(){
        this.goToItem(this.currentItem + this.option.pairScroll);
    }
    prev(){
        this.goToItem(this.currentItem - this.option.pairScroll);
    }

    navigation(){
        let next_btn = this.createDivWithClass('C_next');
        let prev_btn = this.createDivWithClass('C_prev');

        // 👈
        next_btn.innerHTML = '&#10095;'; 
        prev_btn.innerHTML = '&#10094;'; 

        this.element.appendChild(next_btn);
        this.element.appendChild(prev_btn);

        next_btn.addEventListener('click' , () => this.next())
        prev_btn.addEventListener('click' , () => this.prev())
        
    }    
  
    createDivWithClass(className) {
        const div = document.createElement('div');
        div.classList.add(className);
        return div;
    }
}

new Carousel(document.querySelector('.carroussel1'),{
    visibleItem: 4,
    pairScroll: 2
})

new Carousel(document.querySelector('.carroussel2'),{
    visibleItem: 3,
    pairScroll: 2
})