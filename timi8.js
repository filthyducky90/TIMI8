const myNumber = 15; // Þetta er number constant breyta svo hún breytist aldrei
console.log("Þetta er myNumber value:", myNumber)

let myFloatNumber = 5.99; // Þetta er float og það er let svo við getum breytt henni
console.log("MyFloatNumber", myFloatNumber)
console.log("MyFloatNumber + 0.01", (myFloatNumber + 0.01))

const newFloatNumber = myFloatNumber + 10;
console.log("NewfloatNumber: ", newFloatNumber)

myFloatNumber = 20
console.log("myfloatnumber", myFloatNumber) 

// Notum typeof til að finna týpuna á value-inu
console.log("Finna typeof á myNumber:", typeof myNumber)

const typeNull = null
console.log("Finna typeof á typeNull", typeof typeNull) //Þekkt villa þar sem tölvan heldur að type of null er object en það er null.

console.log(1/0) // infinity
console.log(Number("abc")) // Nan

let a = b = c = 30; // a, b og c eru allar með gildi 30

console.log("a upprunalega: ", a)
a +=5

console.log("a eftir +=5:", a)
console.log("b og c óbreytt", b, c)

//// Reiknivirkjar

// +
var laun = 300;
var bonus = 50;

var samtals = laun + bonus;
console.log("Samtals laun:", samtals)

let nafn = "Andri"
let eftirnafn = "Hjálmar"

const fulltNafn = nafn + eftirnafn;
console.log("Fullt Nafn:", fulltNafn)
console.log("Fullt Nafn:", `Strengur með kóða í sér, nafnið er ${nafn} ${eftirnafn}`)

// ++

let magnKarfa = 2;

console.log("Karfa: ", magnKarfa)

// á takka getum sett
++magnKarfa // Það sama og magnKarfa = magnKarfa + 1

console.log("Magn í körfu eftir + takka", magnKarfa)

// á takka getum sett
--magnKarfa // Það sama og magnKarfa = magnKarfa - 1
console.log("Karfa eftir - takka", magnKarfa)

/// Samanburðarvirkjar

var jonAldur = 25
var kingaAldur = 26

const erKingaEldri = kingaAldur > jonAldur
console.log("Er Kinga eldri en Jón?", erKingaEldri)
console.log("Er Kinga eldri en Jón?", erKingaEldri ? "já" : "Nei" )

const erKingaBarn = kingaAldur < 18;
console.log("Er Kinga barn?", erKingaBarn)

let nemendur = 10
let teams = 10

const erStorHopur = (nemendur + teams) >= 20;
console.log("Er Hópurinn stór?", erStorHopur)

/// Rökvirkjar


// && operator logical and
let isMobile = true
let isloggedIn = true

let showAccountPageMobile = isMobile && isloggedIn
console.log("showAccountPageMobile:", showAccountPageMobile)

isloggedIn = false
showAccountPageMobile = isMobile && isloggedIn

console.log("showAccountPageMobile: ", showAccountPageMobile)

// || logical or

let isPremium = false
let isGold = true

const showMusic = (isPremium || isGold ) 
console.log("show music: ", showMusic)

const showSettings = (isPremium || isGold) && isloggedIn
console.log("show settings: ", showSettings)

// ! logical not

console.log("Er ekki isGold", !isGold)
console.log("Er ekki ekki isGold", !!isGold)

console.log("Ekki ekki undefined", !!undefined)
console.log("undefined", undefined)


/// Nokkrir strengja methods

const texti = "Hæ þetta er textinn minn og hann er MJÖG langur og flottur"

/// toUpperCase()
console.log("Upper case texti", texti.toUpperCase())

/// to LowerCase()
console.log("Lower case texti", texti.toLowerCase())


/// indexOf()
console.log(texti.indexOf("Þetta")) // Ekki til skilar -1 því það er case sensitive
console.log(texti.indexOf("þetta")) // Teluyr hvern staf og bil og skilar hvar orðið byrjar

/// length
const allirNemendur = ["Anna", "Birta", "Davíð", "Elías"]
console.log("Fjöldi Nemanda", allirNemendur.length)

/// replace
const saga = "Kinga fór í skólann. \n Kinga fékk sér \"morgunmat\". Kinga fór að sofa"
console.log(saga.replace("Kinga", "Jón"))
console.log(saga.replaceAll("Kinga", "Jón"))

/// Bæta við "", new line, tab inn í steng aka texta

const longStory = "Kinga fór í skólann. \n Kinga fékk sér morgunmat. Kinga fór að sofa"
console.log(longStory)


/// split() færir strengi í fylki útfrá value sem er í split
let nemendaListi = "Anna Birta Davíð Elías"
console.log("Nemendalisti:", nemendaListi)
console.log("Fjöldi Nemenda: ", nemendaListi.length)

const nemendaArray = nemendaListi.split(" ")
console.log("Nemendalisti:", nemendaArray)
console.log("Fjöldi Nemenda: ", nemendaArray.length)

/// slice() 
let sliceTexti = "Hello World, this is me"

let helloWorld = sliceTexti.slice(0,11)
console.log("Hello World: ", helloWorld)
