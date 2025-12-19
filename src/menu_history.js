import { write_matrix,Mt3 } from "./mt3";

let idSelect = ['color-select-list','png-elements-list','icons-list','collections-list','design-kits-list'];
let listId = ["universal-layouts","design-kits","collections","icons","png-elements","color-select","fonts-select","compositional-schemes","dies","VK","behance"];

let listClick  = {// включаем соответсвующие вкладки 
    "universal-layouts":function(nodeName){
        console.log("nodeName",nodeName);
    },
    "design-kits":function(nodeName){
        document.getElementById(nodeName+'-list').style.display = "";
        shift(document.getElementById(nodeName),document.getElementById(nodeName+'-list'))
    },
    "collections":function(nodeName){
        document.getElementById(nodeName+'-list').style.display = "";
        shift(document.getElementById(nodeName),document.getElementById(nodeName+'-list'))
        
    },
    "icons":function(nodeName){
        document.getElementById(nodeName+'-list').style.display = "";
    },
    "png-elements":function(nodeName){
        document.getElementById(nodeName+'-list').style.display = "";
        shift(document.getElementById(nodeName),document.getElementById(nodeName+'-list'))
    },
    "color-select":function(nodeName){
        document.getElementById(nodeName+'-list').style.display = "";
    },


};
function setPanelMenu(){
    let listNode = {};
    listId.map(id=>listNode[id] = document.getElementById(id));
    for (let node in listNode) {
        listNode[node].style.cursor = "pointer";
        listNode[node].addEventListener("click",()=>{
            closeListSelect();
            document.getElementById(node).getElementsByTagName('rect')[0].style.opacity = 1;
            if (listClick[node]) listClick[node](node);
        });
    };
    closeListSelect();
};
function closeListSelect(){// приводи меню в нулевое состояние
    idSelect.map(id=>document.getElementById(id).style.display = "none");
    listId.map(id=>document.getElementById(id).getElementsByTagName('rect')[0].style.opacity = 0);
    shift(document.getElementById("universal-layouts"));
};

function shift(node,nodeDef){//смещаем все что ниже node на величину nodeDef
    let ch = [];
    let parent = node;
    for (let j=0;j<2;j++) {
        parent = parent.parentNode;
        let nd = parent.childNodes;
        for (let i=0;i<nd.length;i++) ch.push(nd[i]);
    };
    ch.map(c=>{
        if (!c.beginCord) c.beginCord = c.getBBox();
    });
    if (nodeDef && !nodeDef.beginCord) nodeDef.beginCord = nodeDef.getBBox();

    ch.map(c=>{
        if (!c.beginCord) c.beginCord = c.getBBox();
    });

    ch.map(c=>{
        if (nodeDef && c.beginCord.y>(node.beginCord.y+node.beginCord.height)) {
            write_matrix(c,new Mt3().trans(0,nodeDef.beginCord.height+10))
        } else write_matrix(c,new Mt3())
    })
};

export {setPanelMenu}