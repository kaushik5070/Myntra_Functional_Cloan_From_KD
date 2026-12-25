let bagItems = [];

initializeStore();

function initializeStore(){
    let bagItemsStr = localStorage.getItem('bagItems');
    try {
        bagItems = bagItemsStr ? JSON.parse(bagItemsStr) : [];
    } catch (error) {
        console.error('Could not read saved bag items:', error);
        bagItems = [];
    }
    if (!Array.isArray(bagItems)) {
        bagItems = [];
    }
    bagItems = bagItems
        .map(itemId => items.find(item => item.id === String(itemId).padStart(3, '0'))?.id)
        .filter(Boolean);
    localStorage.setItem('bagItems', JSON.stringify(bagItems));
    displayItemOnHomepage();
    displayBagIcon();

}

function addToBag(itemId){
    bagItems.push(String(itemId));
    localStorage.setItem('bagItems', JSON.stringify(bagItems));
    displayBagIcon();
}

function displayBagIcon(){
    let bagItemCountElement = document.querySelector('.bag-item-count');
    if (!bagItemCountElement) {
        return;
    }
    if (bagItems.length > 0) {
      bagItemCountElement.style.visibility = 'visible';
      bagItemCountElement.innerText = bagItems.length;
    } else{
        bagItemCountElement.style.visibility = 'hidden';
    }
}

function displayItemOnHomepage(){
    let itemContainerElement = document.querySelector('.items-container');
    if (!itemContainerElement){
        return;
    }
     let innerHTML = '';
      items.forEach(item => {
      innerHTML += ` 
   <div class="item-conteiner">
            <img class="item-image" src="${item.image}" alt="item image">
                <div class="rating">
                    ${item.rating.stars} ⭐ | ${item.rating.count} 
                </div>
                <div class="company-name">${item.company}</div>
                <div class="item-name">${item.item_name}</div>
                <div class="Price">
                    <span class="current-Price">${item.current_price}</span>
                    <span class="orignal-Price">${item.original_price}</span>
                    <span class="discount">${item.discount_percentage}% OFF</span>
                </div>
                <button class="btn-add-bag" onclick="addToBag('${item.id}')">Add to Bag</button>
            </div>`
});
  itemContainerElement.innerHTML = innerHTML;
}
