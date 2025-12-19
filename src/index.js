
import { Mt3, write_matrix } from "./mt3";
import { setPanelHeader } from "./panel_header";
import { setPanelMenu } from "./menu_history";

document.body.insertAdjacentHTML(`afterbegin`,require("./2.svg"));
let svgInterface = document.getElementsByTagName('svg')[0];
svgInterface.removeAttribute("viewBox");
let curentOptionWindow = {
    width:0,
    height:0
};

function createCordNode(){
    ["header",'search','menuHistory',"field"].map(idNode=>{
        let node = document.getElementById(idNode);
        node.beginCord = node.getBBox();
    })
};
createCordNode();

function resize(){//строим адаптивность блоков "header",'search','menuHistory',"field"
    curentOptionWindow = {
        width : window.innerWidth,
        height : window.innerHeight
    };
    svgInterface.setAttribute("width",curentOptionWindow.width);svgInterface.setAttribute("height",curentOptionWindow.height);
    let rectBackground = svgInterface.getElementsByTagName("rect");
    for (let i=0;i<3;i++){
        rectBackground[i].setAttribute("width",curentOptionWindow.width);rectBackground[i].setAttribute("height",curentOptionWindow.height);
    }
    
    //console.log("rectBackground",rectBackground)

    let header = document.getElementById("header");
    let mtHeader = new Mt3()
                        .trans(-header.beginCord.x,-header.beginCord.y)
                        .scl(curentOptionWindow.width/header.beginCord.width);
    write_matrix(header,mtHeader);

    let menuHistory = document.getElementById("menuHistory");
    let defTopMenuHistory = new Mt3()
                                .trans(0,menuHistory.beginCord.y)
                                .multiply(mtHeader)
                                .elements.slice(6,8);
    let mtMenuHistoy = new Mt3()
                        .trans(-menuHistory.beginCord.x,-menuHistory.beginCord.y)
                        .scl((curentOptionWindow.height-defTopMenuHistory[1]-20)/(menuHistory.beginCord.height))
                        .transAr(defTopMenuHistory)
                        .transAr(new Mt3().trans(menuHistory.beginCord.x,0).multiply(mtHeader).elements.slice(6,8))
    write_matrix(menuHistory,mtMenuHistoy);
    write_matrix(document.getElementById("list-menu"),mtMenuHistoy);

    let search = document.getElementById("search");
    let defSearchX = new Mt3()
                        .trans(search.beginCord.x,0)
                        .multiply(mtMenuHistoy)
                        .elements[6];
    let defSearchY = new Mt3()
                        .trans(0,search.beginCord.y)
                        .multiply(mtHeader)
                        .elements[7];  
    let mtSearch = new Mt3()
                    .trans(-search.beginCord.x,-search.beginCord.y)
                    .scl((curentOptionWindow.width-defSearchX-20)/search.beginCord.width)
                    .trans(defSearchX,defSearchY)
    write_matrix(search,mtSearch);

    let field = document.getElementById("field");
    write_matrix(field,new Mt3().trans(-field.beginCord.x-field.beginCord.width/2,-field.beginCord.y-field.beginCord.height/2).trans(curentOptionWindow.width/2,curentOptionWindow.height/2))

};
window.addEventListener("resize",resize);
resize();

//console.log("interface",svgInterface);

setPanelHeader(svgInterface);//события для панелей
setPanelMenu(svgInterface);