const map1 = document.querySelector('#callMap-1');
const map2 = document.querySelector('#callMap-2');
const map3 = document.querySelector('#callMap-3');
const map4 = document.querySelector('#callMap-4');
const map5 = document.querySelector('#callMap-5');
const info1 = document.querySelector('#info-p-1');
const info2 = document.querySelector('#info-p-2');
const info3 = document.querySelector('#info-p-3');
const infoCard1 = document.querySelector('#info-card-1');
const infoCard2 = document.querySelector('#info-card-2');
const infoCard3 = document.querySelector('#info-card-3');

// map functions
try {
    function showMap1(){
        map1.style.display = 'block';
        map2.style.display = 'none';
        map3.style.display = 'none';
        map4.style.display = 'none';
        map5.style.display = 'none';
    }
} catch (error) {
    console.log('Error caught map functions:', error);
}

try {
    function showMap2(){
        map1.style.display = 'none';
        map2.style.display = 'block';
        map3.style.display = 'none';
        map4.style.display = 'none';
        map5.style.display = 'none';
    }
} catch (error) {
    console.log('Error caught map functions:', error);   
}
try {   
    function showMap3(){
        map1.style.display = 'none';
        map2.style.display = 'none';
        map3.style.display = 'block';
        map4.style.display = 'none';
        map5.style.display = 'none';
    }
} catch (error) {
    console.log('Error caught map functions:', error);
}
try {
    function showMap4(){
        map1.style.display = 'none';
        map2.style.display = 'none';
        map3.style.display = 'none';
        map4.style.display = 'block';
        map5.style.display = 'none';
    }
} catch (error) {
    console.log('Error caught map functions:', error);
}
try {
    function showMap5(){
        map1.style.display = 'none';
        map2.style.display = 'none';
        map3.style.display = 'none';
        map4.style.display = 'none';
        map5.style.display = 'block';
    }
} catch (error) {
    console.log('Error caught map functions:', error);
}

// info functions
try {
    function funInfo1() {
        if(info1.style.display == 'block') {
            info1.style.display = 'none';
        }else{
            info1.style.display = 'block';
        }
    }
} catch (error) {
    console.log('Error caught info call functions:', error);
}
try {
    function funInfo2() {
        if(info2.style.display == 'block') {
            info2.style.display = 'none';
        }else{
            info2.style.display = 'block';
        }
    }
} catch (error) {
    console.log('Error caught info call functions:', error);
}
try {
    function funInfo3() {
        if(info3.style.display == 'block') {
            info3.style.display = 'none';
        }else{
            info3.style.display = 'block';
        }
    }
} catch (error) {
    console.log('Error caught info call functions:', error);
}