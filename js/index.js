const map1 = document.querySelector('#callMap-1');
const map2 = document.querySelector('#callMap-2');
const map3 = document.querySelector('#callMap-3');
const map4 = document.querySelector('#callMap-4');
const map5 = document.querySelector('#callMap-5');
const info1 = document.querySelector('#info-p-1');
const info2 = document.querySelector('#info-p-2');
const info3 = document.querySelector('#info-p-3');
const body = document.querySelector('#body');
// other sections p & h
const sectionTwoP = document.querySelector('#section-two-p');
const sectionThreeH = document.querySelector('#section-three-h');
const sectionFourH = document.querySelector('#section-four-h');
const sectionFiveH = document.querySelector('#section-five-h');
const sectionSixH = document.querySelector('#section-six-h');
const sectionSevenH = document.querySelector('#section-seven-h');
const sectionEightH = document.querySelector('#section-eight-h');
const sectionNineH = document.querySelector('#section-nine-h');
const sectionSixName = document.querySelector('#section-six-name');
const sectionFiveKey = document.querySelector('#section-five-key');
const sectionSixBorder = document.querySelector('#section-six-border');
// section 7 cards
const sevenCard1 = document.querySelector('#seven-card1');
const sevenCard2 = document.querySelector('#seven-card2');
const sevenCard3 = document.querySelector('#seven-card3');
const sevenCard4 = document.querySelector('#seven-card4');
const sevenCard5 = document.querySelector('#seven-card5');
// section 7 card h1-h5
const sevenCardh1 = document.querySelector('#seven-card-h1');
const sevenCardh2 = document.querySelector('#seven-card-h2');
const sevenCardh3 = document.querySelector('#seven-card-h3');
const sevenCardh4 = document.querySelector('#seven-card-h4');
const sevenCardh5 = document.querySelector('#seven-card-h5');
// section 7 card p
const sevenCardP1 = document.querySelector('#seven-card1-p1');
const sevenCardP2 = document.querySelector('#seven-card1-p2');
const sevenCardP3 = document.querySelector('#seven-card1-p3');
const sevenCardP4 = document.querySelector('#seven-card2-p1');
const sevenCardP5 = document.querySelector('#seven-card2-p2');
const sevenCardP6 = document.querySelector('#seven-card2-p3');
const sevenCardP7 = document.querySelector('#seven-card3-p1');
const sevenCardP8 = document.querySelector('#seven-card3-p2');
const sevenCardP9 = document.querySelector('#seven-card3-p3');
const sevenCardP10 = document.querySelector('#seven-card4-p1');
const sevenCardP11 = document.querySelector('#seven-card4-p2');
const sevenCardP12 = document.querySelector('#seven-card4-p3');
const sevenCardP13 = document.querySelector('#seven-card5-p1');
const sevenCardP14 = document.querySelector('#seven-card5-p2');
const sevenCardP15 = document.querySelector('#seven-card5-p3');
// section 9 cards
const nineCard1 = document.querySelector('#nine-card-1');
const nineCard2 = document.querySelector('#nine-card-2');
const nineCard3 = document.querySelector('#nine-card-3');
// section 9 card h
const nineCardh1 = document.querySelector('#section-nine-card-h1');
const nineCardh2 = document.querySelector('#section-nine-card-h2');
const nineCardh3 = document.querySelector('#section-nine-card-h3');
// section 9 card p
const nineCardP1 = document.querySelector('#section-nine-p1');
const nineCardP2 = document.querySelector('#section-nine-p2');
const nineCardP3 = document.querySelector('#section-nine-p3');
// footer section
const footer = document.querySelector('footer');
const hr = document.querySelector('hr');

// don"t know if it need
const nightBtn = document.querySelector('#night-btn');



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

// dark mode function
try {
    function darkMode() {
        if(body.style.backgroundColor === "white") {
            body.style.backgroundColor = 'black';
            // section 2 p dark mode
            sectionTwoP.style.color = '#364153';
            sectionThreeH.style.color = '#ffffff';
            sectionFourH.style.color = '#ffffff';
            sectionFiveH.style.color = '#ffffff';
            sectionSixH.style.color = '#ffffff';
            sectionSevenH.style.color = '#ffffff';
            sectionEightH.style.color = '#ffffff';
            sectionNineH.style.color = '#ffffff';
            sectionSixName.style.color = '#ffffffcb';
            sectionFiveKey.style.color = '#ffffffa4';
            sectionSixBorder.style.borderColor = '#002094';
            // section 7 card dark mode
            sevenCard1.style.backgroundColor = '#1f2937';
            sevenCard2.style.backgroundColor = '#1f2937';
            sevenCard3.style.backgroundColor = '#1f2937';
            sevenCard4.style.backgroundColor = '#1f2937';
            sevenCard5.style.backgroundColor = '#1f2937';
            // section 7 card h1-h5 dark mode
            sevenCardh1.style.color = 'white';
            sevenCardh2.style.color = 'white';
            sevenCardh3.style.color = 'white';
            sevenCardh4.style.color = 'white';
            sevenCardh5.style.color = 'white';
            // section 7 card p dark mode
            sevenCardP1.style.color = '#ffffffbd';
            sevenCardP2.style.color = '#ffffffbd';
            sevenCardP3.style.color = '#ffffffbd';
            sevenCardP4.style.color = '#ffffffbd';
            sevenCardP5.style.color = '#ffffffbd';
            sevenCardP6.style.color = '#ffffffbd';
            sevenCardP7.style.color = '#ffffffbd';
            sevenCardP8.style.color = '#ffffffbd';
            sevenCardP9.style.color = '#ffffffbd';
            sevenCardP10.style.color = '#ffffffbd';
            sevenCardP11.style.color = '#ffffffbd';
            sevenCardP12.style.color = '#ffffffbd';
            sevenCardP13.style.color = '#ffffffbd';
            sevenCardP14.style.color = '#ffffffbd';
            sevenCardP15.style.color = '#ffffffbd';
            // section 9 cards dark mode
            nineCard1.style.backgroundColor = '#1f2937';
            nineCard2.style.backgroundColor = '#1f2937';
            nineCard3.style.backgroundColor = '#1f2937';
            // section 9 card h dark mode
            nineCardh1.style.color = 'white';
            nineCardh2.style.color = 'white';
            nineCardh3.style.color = 'white';
            // section 9 card p dark mode
            nineCardP1.style.color = '#ffffffd5';
            nineCardP2.style.color = '#ffffffd5';
            nineCardP3.style.color = '#ffffffd5';
            // footer dark mode
            footer.style.backgroundColor = '#a5a3a3';
            hr.style.borderColor = '#ffffff';
        }else{
            body.style.backgroundColor = 'white';
            // section 2 p dark mode
            sectionTwoP.style.color = '#000000';
            sectionThreeH.style.color = '#000000';
            sectionFourH.style.color = '#000000';
            sectionFiveH.style.color = '#000000';
            sectionSixH.style.color = '#000000';
            sectionSevenH.style.color = '#000000';
            sectionEightH.style.color = '#000000';
            sectionNineH.style.color = '#000000';
            sectionSixName.style.color = '#101828';
            sectionFiveKey.style.color = '#101828';
            sectionSixBorder.style.borderColor = '#155dfc';
            // section 7 card dark mode
            sevenCard1.style.backgroundColor = 'transparent';
            sevenCard2.style.backgroundColor = 'transparent';
            sevenCard3.style.backgroundColor = 'transparent';
            sevenCard4.style.backgroundColor = 'transparent';
            sevenCard5.style.backgroundColor = 'transparent';
            // section 7 card h dark mode
            sevenCardh1.style.color = 'black';
            sevenCardh2.style.color = 'black';
            sevenCardh3.style.color = 'black';
            sevenCardh4.style.color = 'black';
            sevenCardh5.style.color = 'black';
            // section 7 card p dark mode
            sevenCardP1.style.color = 'black';
            sevenCardP2.style.color = 'black';
            sevenCardP3.style.color = 'black';
            sevenCardP4.style.color = 'black';
            sevenCardP5.style.color = 'black';
            sevenCardP6.style.color = 'black';
            sevenCardP7.style.color = 'black';
            sevenCardP8.style.color = 'black';
            sevenCardP9.style.color = 'black';
            sevenCardP10.style.color = 'black';
            sevenCardP11.style.color = 'black';
            sevenCardP12.style.color = 'black';
            sevenCardP13.style.color = 'black';
            sevenCardP14.style.color = 'black';
            sevenCardP15.style.color = 'black';
            // section 9 cards dark mode
            nineCard1.style.backgroundColor = 'transparent';
            nineCard2.style.backgroundColor = 'transparent';
            nineCard3.style.backgroundColor = 'transparent';
            // section 9 card h dark mode
            nineCardh1.style.color = 'black';
            nineCardh2.style.color = 'black';
            nineCardh3.style.color = 'black';
            // section 9 card p dark mode
            nineCardP1.style.color = '#364153';
            nineCardP2.style.color = '#364153';
            nineCardP3.style.color = '#364153';
            // footer dark mode
            footer.style.backgroundColor = '#114a74';
            hr.style.borderColor = '#00786f';
        }
    } 
}
catch (error) {
    console.log('Error caught dark mode function:', error);
}