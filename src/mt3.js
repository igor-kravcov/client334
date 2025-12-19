function read_matrix(el){
    var type="transform";
    var mt="";
    try {
        if (el && el.hasAttribute(type) && ~el.getAttribute(type).indexOf("matrix"))  mt=el.getAttribute(type);
        if (el.style && el.style[type]) mt=el.style[type];
    } catch (e) {};
    
    if (!mt) {return new Mt3()};
    var r=mt.split("(")[1];
    if (~r.indexOf(",")) {r=r.split(",")} else r=r.split(" ");
    for (var i=0;i<r.length;i++) r[i]=parseFloat(r[i]);
    //var s=[[r[0],r[1],0],[r[2],r[3],0],[r[4],r[5],1]];
    var m=new Mt3();
    m.elements[0]=r[0];
    m.elements[1]=r[1];
    m.elements[3]=r[2];
    m.elements[4]=r[3];
    m.elements[6]=r[4];
    m.elements[7]=r[5];
    return m;
    };
    
function write_matrix(el,a) { 
   //if (el.ownerSVGElement=="null") console.log("write_matrix",el);
    var type="transform";
    var s="matrix("+a.elements[0]+","+a.elements[1]+","+a.elements[3]+","+a.elements[4]+","+a.elements[6]+","+a.elements[7]+")";
    if (el.nodeName=="IMG" || el.nodeName=="DIV") {
        el.style.transform=s;
        //console.log("write_matrix",el);
    } else el.setAttribute(type,s);;

};

function multiplyMatrices( a, b ) {

var ae = a.elements;
var be = b.elements;
var te = [];

var a11 = ae[ 0 ], a12 = ae[ 3 ], a13 = ae[ 6 ];
var a21 = ae[ 1 ], a22 = ae[ 4 ], a23 = ae[ 7 ];
var a31 = ae[ 2 ], a32 = ae[ 5 ], a33 = ae[ 8 ];

var b11 = be[ 0 ], b12 = be[ 3 ], b13 = be[ 6 ];
var b21 = be[ 1 ], b22 = be[ 4 ], b23 = be[ 7 ];
var b31 = be[ 2 ], b32 = be[ 5 ], b33 = be[ 8 ];

te[ 0 ] = a11 * b11 + a12 * b21 + a13 * b31;
te[ 3 ] = a11 * b12 + a12 * b22 + a13 * b32;
te[ 6 ] = a11 * b13 + a12 * b23 + a13 * b33;

te[ 1 ] = a21 * b11 + a22 * b21 + a23 * b31;
te[ 4 ] = a21 * b12 + a22 * b22 + a23 * b32;
te[ 7 ] = a21 * b13 + a22 * b23 + a23 * b33;

te[ 2 ] = a31 * b11 + a32 * b21 + a33 * b31;
te[ 5 ] = a31 * b12 + a32 * b22 + a33 * b32;
te[ 8 ] = a31 * b13 + a32 * b23 + a33 * b33;

return te;

}

class Mt3 {
    elements=[
        1,0,0,
        0,1,0,
        0,0,1
        ];
    multiply=function (mt) {
        this.elements=multiplyMatrices(mt,this);
        return this;
    };
    rotX=function(ang){
        var s=Math.sin(ang);
        var c=Math.cos(ang);
        var m=new Mt3();
        m.elements[0]=c;
        m.elements[1]=s;
        m.elements[3]=-s;
        m.elements[4]=c;
        this.multiply(m);
        return this;
    };
    trans=function (a,b) {
        this.elements[6]+=a;
        this.elements[7]+=b;
        return this;
    };
    transAr = function (ar){
        this.elements[6]+=ar[0];
        this.elements[7]+=ar[1];
        return this;
    };
    scale=function (a,b){
        var m=new Mt3();
        m.elements[0]=a;
        m.elements[4]=b;
        this.elements=multiplyMatrices(m,this);
        return this;
    };
    scl=function(sc){
        return this.scale(sc,sc);

    }
    clone=function () {
        var m=new Mt3();
        m.elements=this.elements.slice();
        return m;
    };
    InverseMatrix = function() {  // Обратная матрица
        var A = [[],[],[]];
        for (var i=0;i<3;i++) for (var j=0;j<3;j++) A[i][j] = this.elements[i*3+j];
        function Determinant(A) {  // Определитель матрицы (используется алгоритм Барейса)
    
            var N = A.length, B = [], denom = 1, exchanges = 0;
            for (var i = 0; i < N; ++i)
             { B[i] = [];
               for (var j = 0; j < N; ++j) B[i][j] = A[i][j];
             }
            for (var i = 0; i < N-1; ++i)
             { var maxN = i, maxValue = Math.abs(B[i][i]);
               for (var j = i+1; j < N; ++j)
                { var value = Math.abs(B[j][i]);
                  if (value > maxValue){ maxN = j; maxValue = value; }
                }
               if (maxN > i)
                { var t = B[i]; B[i] = B[maxN]; B[maxN] = t;
                  ++exchanges;
                }
               else { if (maxValue == 0) return maxValue; }
               var value1 = B[i][i];
               for (var j = i+1; j < N; ++j)
                { var value2 = B[j][i];
                  B[j][i] = 0;
                  for (var k = i+1; k < N; ++k) B[j][k] = (B[j][k]*value1-B[i][k]*value2)/denom;
                }
               denom = value1;
             }                                           //@ http://mathhelpplanet.com/viewtopic.php?f=44&t=22390
            if (exchanges%2) return -B[N-1][N-1];
            else return B[N-1][N-1];
        };
        var det = Determinant(A);
        if (det == 0) return false;
        var N = A.length, invA = [];
        for (var i = 0; i < N; i++)
         { invA[i] = [];
           for (var j = 0; j < N; j++)
            { var B = [], sign = ((i+j)%2==0) ? 1 : -1;
              for (var m = 0; m < j; m++)
               { B[m] = [];
                 for (var n = 0; n < i; n++)   B[m][n] = A[m][n];
                 for (var n = i+1; n < N; n++) B[m][n-1] = A[m][n];
               }
              for (var m = j+1; m < N; m++)
               { B[m-1] = [];
                 for (var n = 0; n < i; n++)   B[m-1][n] = A[m][n];
                 for (var n = i+1; n < N; n++) B[m-1][n-1] = A[m][n];
               }
              invA[i][j] = sign*Determinant(B)/det;
            }
         };
        let e = new Mt3();
        for (var i=0;i<3;i++) for (var j=0;j<3;j++)  e.elements[i*3+j] = invA[i][j];
        return  e;
    };

    constructor() { 
    }
};

export {Mt3,read_matrix,write_matrix}