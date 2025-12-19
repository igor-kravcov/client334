function setPanelHeader(svgPanel){
    let listId = ['tools','begin_padge','categories','templates','button_menu'];
    let listNode = {};
    listId.map(id=>listNode[id] = document.getElementById(id));
    for (let node in listNode) {
        listNode[node].style.cursor = "pointer";
        listNode[node].addEventListener("click",()=>{alert(node)})
    };
};

export {setPanelHeader}